# Weather App

A city-based weather application built with HTML, CSS, and Vanilla JavaScript. It uses the OpenCage Geocoding API to resolve a city name into coordinates, then requests current conditions from OpenWeatherMap.

## Features

- Search for a city using the form or Enter key.
- Convert the city name into latitude and longitude with OpenCage.
- Retrieve current weather from OpenWeatherMap.
- Display temperature in Celsius, weather condition, humidity, and wind speed.
- Convert wind speed from metres per second to kilometres per hour.
- Show loading, validation, not-found, and API error messages.
- Cancel an earlier search if a newer search is started.
- Responsive layout and accessible status announcements.

## Technologies

HTML5 · CSS3 · Vanilla JavaScript · Fetch API · URL / URLSearchParams · async/await · DOM manipulation

## API setup

This project requires API keys from [OpenCage](https://opencagedata.com/) and [OpenWeatherMap](https://openweathermap.org/api).

1. Copy `config.example.js` and rename the copy to `config.js`.
2. Add your own OpenCage and OpenWeatherMap API keys to `config.js`.
3. Open `index.html` in a modern browser (or serve the folder with a local development server).

Example configuration:

```js
window.CONFIG = {
  geocodeAPIKey: "YOUR_OPENCAGE_API_KEY",
  weatherAPIKey: "YOUR_OPENWEATHERMAP_API_KEY"
};
```

The real `config.js` is excluded by `.gitignore`. Never commit API credentials. Because this is a browser-only learning project, keys used in client-side JavaScript can still be inspected by visitors. Restrict keys by provider settings and usage limits. For production, proxy API requests through a backend and keep credentials in server-side environment variables.

## How it works

1. The user submits a city name.
2. The application sends the name to OpenCage and reads the first matching result.
3. The returned latitude and longitude are passed to OpenWeatherMap.
4. The app converts Kelvin to Celsius and metres per second to kilometres per hour.
5. Weather details are rendered into the page using DOM updates.

## Improvements made during review

- Removed console logging of user input and API response objects.
- Replaced HTML string injection with safe `textContent` updates.
- Added HTTP response validation and readable error handling.
- Added an API configuration example and excluded the real local config file.
- Added form submission support, input validation, loading state, and cancellation of stale requests.
- Added a responsive and accessible result/status layout.

## Learning focus

Working with multiple REST APIs, asynchronous JavaScript, Fetch API, JSON responses, URLSearchParams, DOM manipulation, unit conversion, error handling, and client-side credential hygiene.
