// WEATHER API
const weatherAPI = 'https://api.open-meteo.com/v1/forecast?';
const data = 'current=temperature_2m,wind_speed_10m,relative_humidity_2m';

const temperature = document.getElementById("temperature");
const humidity = document.getElementById("humidity");
const wind_speed = document.getElementById("wind_speed");

if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(showPosition, showError);
} else {
    console.log('Geo Location is NOT Supported by this Device');
}

function showPosition(position) {
    const latitude = position.coords.latitude;
    const longitude = position.coords.longitude;
    const weatherAPIUrl = `${weatherAPI}latitude=${latitude}&longitude=${longitude}&${data}`;
    getWeather(weatherAPIUrl);
}

function showError(error) {
    switch (error.code) {
        case error.PERMISSION_DENIED:
            console.log("User denied the request for Geolocation.");
            break;
        case error.POSITION_UNAVAILABLE:
            console.log("Location information is unavailable.");
            break;
        case error.TIMEOUT:
            console.log("The request to get user location timed out.");
            break;
        case error.UNKNOWN_ERROR:
            console.log("An unknown error occurred.");
            break;
    }
}

async function getWeather(apiUrl) {
    try {
        const response = await fetch(apiUrl);
        if (!response.ok) throw new Error('FAILED TO FETCH DATA');
        const jsonFile = await response.json();
        temperature.innerHTML = `Temperature : ${jsonFile.current.temperature_2m} °C`;
        humidity.innerHTML = `Humidity : ${jsonFile.current.relative_humidity_2m} %`;
        wind_speed.innerHTML = `Wind Speed : ${jsonFile.current.wind_speed_10m} mm`;
    } catch (err) {
        console.error(err);
    }
}