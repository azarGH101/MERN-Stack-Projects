# Digital Clock

A responsive browser-based digital clock built with HTML, CSS, and vanilla JavaScript. It displays the current local time in 12-hour format alongside the date and weekday.

## Application Preview

![Digital Clock application preview](screenshots/digital-clock-preview.svg)

## Features

- Displays live hours, minutes, and seconds.
- Uses a 12-hour clock with AM/PM.
- Shows the current date, month, year, and weekday.
- Updates every second using `setInterval()`.
- Pads single-digit time and date values with leading zeroes.
- Uses a responsive layout for smaller screens.
- Changes the AM/PM indicator background colour.

## Technologies

- HTML5
- CSS3 (Flexbox and responsive media query)
- Vanilla JavaScript
- JavaScript Date API
- `setInterval()` and `String.padStart()`

## Run locally

1. Clone or download this project folder.
2. Open `Digital_Clock.html` in a modern browser.
3. The clock starts automatically and uses your device's local date and time.

## Project files

- `Digital_Clock.html` — page structure.
- `Digital_Clock.css` — layout, colours, and responsive styling.
- `Digital_Clock.js` — time/date calculation and one-second updates.
- `screenshots/digital-clock-preview.svg` — visual project preview.

## Fixes made during review

- Corrected 12-hour conversion so midnight is 12 AM and noon is 12 PM.
- Corrected the month display by adding one to JavaScript's zero-based month value.
- Rendered the clock immediately instead of waiting for the first interval.
- Improved sizing and spacing for narrow screens.

## Learning focus

Working with the JavaScript Date API, converting between 24-hour and 12-hour time, formatting values with `padStart()`, updating the DOM, and scheduling repeated updates with `setInterval()`.
