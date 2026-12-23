# Snake Game

A classic Snake game built with HTML5 Canvas, CSS, and Vanilla JavaScript. Guide the snake to eat food, grow longer, and avoid hitting the walls or its own body.

## Preview

![Snake Game preview](screenshots/snake-game-preview.svg)

## Features

- Canvas-based game board with grid rendering.
- Keyboard controls using arrow keys or W, A, S, D.
- Start, pause, resume, and restart controls.
- On-screen directional controls for touch devices.
- Food spawning only in unoccupied grid cells.
- Snake growth and score tracking after eating food.
- Wall and self-collision detection.
- Persistent high score using browser Local Storage.
- Game-over and pause overlays.
- Responsive layout.

## Technologies

- HTML5 and Canvas API
- CSS3
- Vanilla JavaScript
- DOM selection and event listeners
- setInterval / clearInterval
- Local Storage
- Arrays and object-based game state

## Run locally

1. Clone or download this project folder.
2. Open `index.html` in a modern browser.
3. Press **Start game** or **Enter**.
4. Use arrow keys or W/A/S/D to steer.
5. Press **Space** to pause or resume.

No package installation or build process is required.

## Game logic

The snake is represented as an array of grid-coordinate objects. Each tick calculates a new head position from the current direction. If the head reaches the food, the snake grows and the score increases. Otherwise, the tail is removed to preserve its current length.

Before updating the board, the game checks wall and body collisions. Food placement selects an unoccupied grid cell. The high score is stored in Local Storage and restored when the page is reopened.

## Improvements made during review

- Replaced the recursive timeout loop with one managed interval to prevent duplicate game loops after repeated pause/resume input.
- Added a clear ready/running/paused/game-over state flow.
- Prevented immediate 180-degree reversal.
- Corrected self-collision handling, including the tail cell when it moves away.
- Ensured food never spawns inside the snake.
- Added touch-friendly direction buttons.
- Added safe Local Storage access and persistent high-score updates.
- Removed automatic page reload after game over; users can restart from the interface.
- Replaced deprecated numeric key-code handling with modern key values.

## Learning focus

Canvas drawing, keyboard input, game loops, arrays, coordinate systems, collision detection, state management, browser storage, and responsive interaction design.