# Memory Match Game

A 4 × 4 memory matching game built with HTML, CSS, and Vanilla JavaScript. Flip two cards per turn and find all eight matching emoji pairs.

## Preview

![Memory Match game preview](screenshots/memory-game-preview.svg)

## Features

- 16 cards containing 8 matching emoji pairs.
- Randomized card order every time the game starts or restarts.
- Flip two cards per turn and compare their pair identifiers.
- Automatically keep matched pairs face-up and disable them.
- Hide non-matching cards after a short delay.
- Track moves and matched pairs.
- Display a completion dialog when all pairs are found.
- Restart the game at any time.
- Responsive layout and keyboard-accessible card buttons.

## Technologies

HTML5 · CSS3 · Vanilla JavaScript · DOM manipulation · Event listeners · Arrays · Fisher–Yates shuffle · Timers · Dialog element

## Run locally

1. Download or clone this project folder.
2. Open `index.html` in a modern browser.
3. Select two cards at a time and find all matching pairs.

No package installation or build step is required.

## Game logic

The game creates a deck by duplicating eight emoji symbols and shuffling the 16 entries with the Fisher–Yates algorithm. Each card stores a pair identifier in a `data-pair` attribute.

The first selected card is held until a second card is selected. Each two-card attempt counts as one move. Matching cards remain visible and become disabled; non-matching cards are concealed after a short delay. The board is locked during that delay to prevent additional clicks from interfering with the current turn.

## Improvements made during review

- Replaced fragile background-image URL parsing with explicit `data-pair` identifiers.
- Corrected move counting so every two-card attempt counts as one move, whether it matches or not.
- Prevented selecting the same card twice in one turn.
- Locked the board while a mismatch is waiting to flip back.
- Replaced the ineffective `arguments.callee` listener-removal approach with disabled matched cards.
- Used a Fisher–Yates shuffle for randomized card positions.
- Added an accessible completion dialog, live game status, and restart behavior.
- Removed console logging and unused variables.

## Asset note

The supplied ZIP contained unrelated files, including personal/business documents, design source files, torrent metadata, and large unused archives. Those files are intentionally excluded. This cleaned version uses built-in emoji symbols and has no third-party image-asset dependency.

## Learning focus

DOM manipulation, event handling, arrays, shuffling, state management, timers, conditional logic, and accessible interactive controls.