# Find Longest and Smallest Word

A simple JavaScript DOM manipulation project that finds the longest or shortest word in a user-provided text string.

## Preview

![Find Longest and Smallest Word project preview](screenshots/longest-smallest-word-preview.svg)

## Features

- Accepts a sentence or text input.
- Finds the longest word with one button.
- Finds the shortest word with another button.
- Handles leading, trailing, and repeated whitespace.
- Displays a helpful message when the input is empty.
- Shows the selected word in a read-only result field.
- Responsive layout for desktop and mobile screens.

## Technologies

- HTML5
- CSS3
- Vanilla JavaScript
- DOM manipulation
- String methods and loops
- Event listeners

## Run locally

1. Clone or download this project folder.
2. Open `Find_Longest_String.html` in a modern browser.
3. Enter a sentence.
4. Select **Get Longest Word** or **Get Smallest Word**.

No package installation or build step is required.

## How it works

The input is trimmed and split into words using a whitespace regular expression (`/\\s+/`). The selected function loops through the resulting array and compares each word's `length` with the current candidate.

- Longest word: replace the candidate when a longer word is found.
- Smallest word: replace the candidate when a shorter word is found.

If multiple words share the same length, the first matching word is returned. Punctuation is not removed; it counts as part of a word.

## Improvements made during review

- Added validation for empty or whitespace-only input.
- Normalized repeated spaces, tabs, and line breaks before comparing words.
- Removed the arbitrary minimum word length that previously excluded one-character words.
- Replaced the array `map()` side-effect loop with straightforward `for...of` loops.
- Connected buttons using JavaScript event listeners instead of inline HTML handlers.
- Improved labels, result-field behavior, keyboard focus visibility, and mobile styling.

## Learning focus

DOM selection and updates, event handling, string splitting, whitespace normalization, array iteration, string length comparison, and input validation.
