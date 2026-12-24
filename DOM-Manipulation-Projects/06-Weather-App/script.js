// Weather App — OpenCage geocoding + OpenWeatherMap current conditions.
const form=document.getElementById('search-form');
const cityInput=document.getElementById('city-name');
const searchButton=document.getElementById('search-button');
const statusElement=document.getElementById('status');
const resultElement=document.getElementById('weather-result');
const iconElement=document.getElementById('weather-icon');
const cityElement=document.getElementById('city-label');
const descriptionElement=document.getElementById('weather-description');
const temperatureElement=document.getElementById('temperature');
const humidityElement=document.getElementById('humidity');
const windElement=document.getElementById('wind-speed');
let activeController=null;

function setStatus(message,type='info'){
 statusElement.textContent=message;
 statusElement.classList.toggle('error',type==='error');
}
function getConfig(){
 if(!window.CONFIG||!CONFIG.geocodeAPIKey||!CONFIG.weatherAPIKey||
    CONFIG.geocodeAPIKey==='YOUR_OPENCAGE_API_KEY'||CONFIG.weatherAPIKey==='YOUR_OPENWEATHERMAP_API_KEY'){
  throw new Error('API keys are not configured. Follow the setup instructions in README.md.');
 }
 return CONFIG;
}
async function fetchJson(url,signal){
 const response=await fetch(url,{signal});
 let data;
 try{data=await response.json();}catch{throw new Error('The server returned an unreadable response.');}
 if(!response.ok){
  const message=data?.status?.message||data?.message||'Request failed';
  throw new Error(`${message} (HTTP ${response.status})`);
 }
 return data;
}
async function searchWeather(city){
 if(activeController)activeController.abort();
 activeController=new AbortController();
 const {signal}=activeController;
 searchButton.disabled=true;
 resultElement.hidden=true;
 setStatus('Looking up the city and retrieving weather…');
 try{
  const config=getConfig();
  const geoUrl=new URL('https://api.opencagedata.com/geocode/v1/json');
  geoUrl.search=new URLSearchParams({q:city,key:config.geocodeAPIKey,limit:'1'}).toString();
  const geoData=await fetchJson(geoUrl,signal);
  const location=geoData.results?.[0];
  if(!location)throw new Error('City not found. Check the spelling and try again.');
  const {lat, lng}=location.geometry;
  const weatherUrl=new URL('https://api.openweathermap.org/data/2.5/weather');
  weatherUrl.search=new URLSearchParams({lat:String(lat),lon:String(lng),appid:config.weatherAPIKey}).toString();
  const weather=await fetchJson(weatherUrl,signal);
  renderWeather(weather,location.formatted||city);
  setStatus('Weather updated successfully.');
 }catch(error){
  if(error.name==='AbortError')return;
  setStatus(error.message||'Unable to retrieve weather. Please try again.', 'error');
 }finally{
  if(activeController?.signal===signal){searchButton.disabled=false;activeController=null;}
 }
}
function renderWeather(data,place){
 const condition=data.weather?.[0];
 if(!data.main||!condition)throw new Error('Weather data is incomplete. Please try another city.');
 cityElement.textContent=place;
 descriptionElement.textContent=condition.description||condition.main||'Current conditions';
 temperatureElement.textContent=`${(data.main.temp-273.15).toFixed(1)} °C`;
 humidityElement.textContent=`${data.main.humidity}%`;
 const windKmh=Number(data.wind?.speed||0)*3.6;
 windElement.textContent=`${windKmh.toFixed(1)} km/h`;
 iconElement.src=condition.icon? `https://openweathermap.org/img/wn/${encodeURIComponent(condition.icon)}@2x.png`:'';
 iconElement.alt=condition.description? `Weather: ${condition.description}`:'Weather icon';
 resultElement.hidden=false;
}
form.addEventListener('submit',event=>{
 event.preventDefault();
 const city=cityInput.value.trim();
 if(!city){setStatus('Please enter a city name.','error');resultElement.hidden=true;return;}
 searchWeather(city);
});
