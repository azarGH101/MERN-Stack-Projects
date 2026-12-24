# Weather App

A city-based weather application built with HTML, CSS, and Vanilla JavaScript. It uses the OpenCage Geocoding API to find a city's coordinates and the OpenWeatherMap API to retrieve current weather conditions.

## Preview

![Weather App preview](screenshots/weather-app-preview.svg)

## Features

- Search for weather by city name.
- Submit searches using the button or Enter key.
- Convert a city name into geographic coordinates with OpenCage.
- Retrieve current conditions from OpenWeatherMap.
- Display temperature in Celsius, weather condition, humidity, and wind speed.
- Loading, validation, and API error states.
- Responsive layout for desktop and mobile.

## Technologies

HTML5 · CSS3 · Vanilla JavaScript · Fetch API · OpenCage Geocoding API · OpenWeatherMap API · DOM manipulation · async/await

## API configuration

**Do not publish API keys.** The original uploaded archive included live-looking API credentials in `config.js`. That file is intentionally excluded from this public repository.

1. Create an API key with [OpenCage](https://opencagedata.com/) and [OpenWeatherMap](https://openweathermap.org/api).
2. Copy `config.example.js` and rename the copy to `config.js`.
3. Replace the placeholders with your own keys.
4. Open `index.html` in a browser and search for a city.

The local `config.js` is excluded by `.gitignore`. Browser-based API keys are still visible to users in client-side applications, so restrict keys by provider-supported usage limits and domains where possible. For production, proxy API requests through a backend and keep secrets server-side.

## How it works

1. The user enters a city and submits the search form.
2. The app sends the city name to OpenCage and reads the returned latitude and longitude.
3. The coordinates are sent to OpenWeatherMap with metric units enabled.
4. The app creates and updates the report using DOM elements and `textContent`.

## Improvements made during review

- Removed the exposed API credentials from the public project.
- Added a safe configuration template and Git ignore rule.
- Replaced chained promise callbacks with async/await.
- Added HTTP status and API error handling, including invalid key and rate-limit messages.
- Encoded query parameters with `URLSearchParams`.
- Used `textContent` and DOM node creation instead of injecting city names into HTML.
- Added loading state, empty state, validation, and accessible status messaging.
- Used the API's metric unit option rather than manually converting Kelvin.
- Improved responsive layout and semantic form handling.

## Learning focus

Fetch API, async/await, HTTP responses, API integration, geocoding, DOM creation, form events, error handling, and client-side credential hygiene.