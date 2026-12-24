const form=document.getElementById("weather-form");
const cityInput=document.getElementById("cityName");
const searchButton=document.getElementById("search");
const content=document.getElementById("weather-content");
const config=window.WEATHER_CONFIG||{};
const geocodeAPIKey=config.geocodeAPIKey;
const weatherAPIKey=config.weatherAPIKey;
const iconUrl=code=>`https://openweathermap.org/img/wn/${encodeURIComponent(code)}@2x.png`;

function showMessage(title,description,icon="⚠️"){
  const wrap=document.createElement("div");wrap.className="empty-state";
  const symbol=document.createElement("span");symbol.setAttribute("aria-hidden","true");symbol.textContent=icon;
  const heading=document.createElement("h2");heading.textContent=title;
  const detail=document.createElement("p");detail.textContent=description;
  wrap.append(symbol,heading,detail);content.replaceChildren(wrap);
}
function setLoading(isLoading){
  searchButton.disabled=isLoading;searchButton.textContent=isLoading?"Searching…":"Search";
  cityInput.disabled=isLoading;
}
async function getJson(url){
  const response=await fetch(url);
  if(!response.ok){
    if(response.status===401)throw new Error("The weather service rejected the API key. Check your configuration.");
    if(response.status===404)throw new Error("The requested location or weather data was not found.");
    if(response.status===429)throw new Error("The API request limit has been reached. Try again later.");
    throw new Error(`The service returned an error (HTTP ${response.status}).`);
  }
  return response.json();
}
async function fetchWeather(city){
  const geocodeUrl=new URL("https://api.opencagedata.com/geocode/v1/json");
  geocodeUrl.search=new URLSearchParams({q:city,key:geocodeAPIKey,limit:"1"}).toString();
  const geo=await getJson(geocodeUrl);
  const place=geo.results?.[0];
  if(!place)throw new Error("City not found. Check the spelling and try again.");
  const {lat, lng}=place.geometry;
  const weatherUrl=new URL("https://api.openweathermap.org/data/2.5/weather");
  weatherUrl.search=new URLSearchParams({lat:String(lat),lon:String(lng),appid:weatherAPIKey,units:"metric"}).toString();
  const weather=await getJson(weatherUrl);
  renderWeather(weather,place.formatted||city);
}
function makeElement(tag,className,text){
  const element=document.createElement(tag);if(className)element.className=className;
  if(text!==undefined)element.textContent=text;return element;
}
function renderWeather(data,location){
  const main=data.main||{},wind=data.wind||{},condition=data.weather?.[0]||{};
  const panel=makeElement("article","report");
  const top=makeElement("div","report-top");
  const details=makeElement("div","condition");
  details.append(makeElement("p","location",location),makeElement("h2","temperature",`${Math.round(main.temp)}°C`),makeElement("p","description",condition.description||"Current conditions"));
  const icon=document.createElement("img");icon.className="weather-icon";icon.src=iconUrl(condition.icon||"01d");icon.alt=condition.description||"Weather icon";icon.width=100;icon.height=100;
  top.append(details,icon);
  const metrics=makeElement("div","metrics");
  const humidity=makeElement("div","metric");humidity.append(makeElement("span","metric-icon","💧"),makeElement("div","", "Humidity"),makeElement("strong","",`${main.humidity??"—"}%`));
  const windMetric=makeElement("div","metric");windMetric.append(makeElement("span","metric-icon","💨"),makeElement("div","","Wind speed"),makeElement("strong","",`${wind.speed??"—"} m/s`));
  metrics.append(humidity,windMetric);panel.append(top,metrics);content.replaceChildren(panel);
}
form.addEventListener("submit",async event=>{
  event.preventDefault();const city=cityInput.value.trim();
  if(!city){showMessage("Enter a city","Please type a city name before searching.");return;}
  if(!geocodeAPIKey||!weatherAPIKey||geocodeAPIKey.startsWith("YOUR_")||weatherAPIKey.startsWith("YOUR_")){
    showMessage("API keys required","Copy config.example.js to config.js and add your own OpenCage and OpenWeatherMap API keys.");return;
  }
  setLoading(true);showMessage("Finding your weather","Contacting the geocoding and weather services…","🌍");
  try{await fetchWeather(city);}catch(error){showMessage("Unable to load weather",error.message||"Please try again.");}
  finally{setLoading(false);}
});