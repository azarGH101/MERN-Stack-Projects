# Advice App

A small React application that fetches random advice from the public Advice Slip API. It loads an initial message when the app opens and lets the user request another message while tracking successful advice responses.

## Features

- Fetches an initial advice message on page load.
- Requests another message with a button click.
- Displays a count of successfully loaded advice messages.
- Shows loading and error states.
- Prevents overlapping requests.
- Validates the API response before updating the UI.
- Uses an accessible live region for updated advice.
- Responsive layout.

## Technologies

- React
- JavaScript (ES6+)
- React Hooks: `useState`, `useEffect`, `useCallback`, and `useRef`
- Fetch API and async/await
- CSS3
- Advice Slip API

## Run locally

You need Node.js and npm installed.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite in your browser. To create a production build:

```bash
npm run build
npm run preview
```

## How it works

The component requests JSON from `https://api.adviceslip.com/advice`. It checks the HTTP response and validates the returned `slip.advice` value before displaying it. The advice counter increments only after a valid response is received. A request lock prevents rapid repeated clicks from creating overlapping requests, and an AbortController cancels an in-flight request when the component unmounts.

## Improvements made during review

- Fixed the counter update to use a functional state updater, avoiding stale state.
- Added loading and user-facing error states instead of only logging errors to the console.
- Added response validation and HTTP status checking.
- Prevented overlapping requests and cancelled a pending request on unmount.
- Removed console logging of fetched advice.
- Added semantic headings, button type, and an accessible live region.

## Learning focus

React state management, effect lifecycle, asynchronous API calls, event handling, conditional rendering, loading/error UX, and safe component cleanup.

## API

Advice Slip API: https://api.adviceslip.com/
