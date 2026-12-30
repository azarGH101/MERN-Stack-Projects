# Auto-Save Note Editor

A React note editor that automatically saves the user's text in browser Local Storage after a short pause in typing. The note is restored when the page is opened again in the same browser.

## Features

- Edit a note in a controlled React textarea.
- Automatically save after 1.5 seconds without typing (debounced save).
- Display Idle, Typing, Saving, Saved, and Not saved statuses.
- Restore the saved note on page load.
- Clear the note and remove its saved value from Local Storage.
- Display a live character count and last-saved time.
- Handle browser storage access errors.
- Responsive layout and accessible status announcements.

## Technologies

- React 18
- JavaScript (ES6+)
- `useState` for note and save-status state
- `useEffect` for debounced persistence and cleanup
- `useRef` for timer references
- Browser Local Storage API
- CSS3
- Vite

## Run locally

Install Node.js, then run:

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. To create and preview a production build:

```bash
npm run build
npm run preview
```

## How it works

The textarea is controlled by React state. Whenever the note changes, an effect clears the previous debounce timer and starts a new one. If the user stops typing for 1.5 seconds, the latest note is written to Local Storage. When the component mounts, it reads the previously saved value and restores it into the editor. Clearing the note removes the stored value.

## Improvements made during review

- Added timer cleanup so outdated debounce callbacks do not save stale text.
- Added safe handling for Local Storage read/write/remove failures.
- Removed unused refs and commented-out legacy effect code.
- Added a clear-note action that cancels pending saves.
- Added explicit save-state feedback, character count, and last-saved time.
- Added accessible labels and live status announcements.
- Added Vite project setup so the component can run independently.

## Important note

This project stores notes only in the current browser's Local Storage. It does not sync across devices, and clearing browser site data can remove the saved note. Do not use this demo to store sensitive information.

## Learning focus

React controlled inputs, state management, effect dependencies, debounce patterns, timer cleanup, browser storage, error handling, and accessible UI feedback.
