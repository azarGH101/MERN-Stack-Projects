# Get User Location Automatically

A small browser-based JavaScript project that uses the **Geolocation API** to request the user's current coordinates and display latitude, longitude, and estimated accuracy.

## Preview

![Get User Location application preview](screenshots/get-user-location-preview.svg)

## Features

- Requests location after the user clicks the button.
- Uses the browser Geolocation API.
- Displays latitude and longitude.
- Displays the browser-reported location accuracy.
- Handles permission denial, unavailable position, and timeout errors.
- Provides a retry action.
- Checks for browser Geolocation API support and secure-context requirements.
- Explains how location data is used in this demo.

## Technologies

- HTML5
- CSS3
- Vanilla JavaScript
- Browser Geolocation API
- DOM manipulation and event listeners

## Run locally

1. Clone or download this project folder.
2. Open the folder using a local development server, or host it on an HTTPS website.
3. Open the page and click **Get My Location**.
4. Allow location permission in the browser prompt.

**Important:** Most browsers require a secure context (HTTPS or localhost) for Geolocation API access. Opening the page directly as a local `file://` URL may not work consistently.

## Project files

- `Gety_User_Location_Automatically.html` — page structure.
- `Gety_User_Location_Automatically.css` — styling and responsive layout.
- `Gety_User_Location_Automatically.js` — location request, coordinate display, and error handling.
- `screenshots/get-user-location-preview.svg` — visual preview illustration.

## Improvements made during review

- Removed the duplicate inline JavaScript implementation and connected the external JavaScript file.
- Changed automatic page-load location access to a user-initiated button click, so the user can choose when to share location.
- Added explicit handling for unsupported browsers and insecure contexts.
- Added clear messages for permission denial, unavailable location, and request timeout.
- Added a timeout and high-accuracy request options.
- Displays latitude, longitude, and reported accuracy in the page rather than only logging coordinates to the console.
- Added responsive styling and a privacy explanation.

## Privacy note

This demo requests coordinates through the browser and displays them in the page. It does not transmit them to a server or store them. The browser controls the permission prompt.

## Learning focus

Browser APIs, Geolocation API, asynchronous callbacks, event listeners, permission/error handling, DOM updates, and secure-context requirements.
