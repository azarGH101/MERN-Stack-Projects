# Currency Converter with Weather Information

A browser-based JavaScript mini project that combines currency conversion with a current-location weather report.

## Application Screenshot

![Currency Converter with current-location weather](screenshots/currency-converter.webp)

## Features

- Loads currency codes and names from a public currency API.
- Lets the user choose a source currency and a target currency.
- Calculates the converted value as the amount is typed.
- Requests browser geolocation and displays current temperature, relative humidity, and wind speed.
- Retrieves the public IP address and logs IP-based location details to the browser console.

## Technologies

- HTML5
- CSS3
- JavaScript (Vanilla JS)
- Fetch API and JSON
- Browser Geolocation API
- Local external APIs: jsDelivr-hosted currency data, Open-Meteo, ipify, and ip-api.com

## Run locally

1. Download or clone this folder.
2. Open `Currency_Converter.html` in a modern browser.
3. Allow location access when prompted to load the weather report.
4. Select both currencies, enter an amount, and view the converted value.

For best results, run through a local development server and allow location access. Browser geolocation generally requires a secure context (HTTPS or localhost).

## Project files

- `Currency_Converter.html` — page structure and embedded styling.
- `Fetch_API_Currency_Converter.js` — loads currency options and fetches exchange rates.
- `Show_Weather_of_Current_Location.js` — reads browser coordinates and requests current weather.
- `Get_IP_Addreess.js` — obtains the public IP and logs IP-based location data.

## Notes and current limitations

- The conversion runs on the input event; there is no active Convert button in the current HTML.
- Select both currencies before entering an amount.
- The IP-based location result is currently written to the console, not displayed in the page.
- The weather panel reports wind speed with the unit label `mm` in the original implementation; this label should be corrected to the API's wind-speed unit.
- API availability and rate data depend on the external services.
- Separate experimental POST/local-storage scripts from the archive are not included because they are not connected to this application; the local-storage experiment also contained personal sample data.

## Learning focus

Working with asynchronous JavaScript, Fetch API requests, JSON responses, dynamic select options, browser geolocation, and combining data from multiple external APIs.
