# Compute Sum of All Digits in Given Text

A beginner-friendly JavaScript DOM project that scans user-entered text, identifies each individual digit (`0`–`9`), adds the digit values, and displays the result.

## Result preview

![Compute Sum of All Digits - result preview](screenshots/result-preview.svg)

This preview illustrates the sample calculation: `a1b2c3d4` produces `10`.

## Example

- **Input:** `a1b2c3d4`
- **Calculation:** `1 + 2 + 3 + 4`
- **Output:** `10`

This project adds individual digit characters, not complete multi-digit numbers. For example, `a12b3` produces `6` (`1 + 2 + 3`), not `15`.

## Features

- Accepts text through an HTML input field
- Checks each character to identify ASCII digits from `0` to `9`
- Converts matching characters to numbers
- Accumulates and displays the sum
- Uses CSS for layout and includes a small-screen media query

## Technologies

- HTML5
- CSS3
- Vanilla JavaScript

## How to run

1. Download or clone this project folder.
2. Keep the HTML, CSS, and JavaScript files in the same directory.
3. Open `Compute_all_digits.html` in a modern web browser.
4. Enter text containing digits and click **Click** to calculate the sum.

No package installation or build step is required.

## Core logic

The `sumOfDigits()` function reads the input value, loops through its characters, checks whether each character is between `0` and `9`, converts each matching character with `Number()`, and adds it to an accumulator. It then writes the result to the output field.

## Current limitations / improvements

This is a learning exercise, not a production-ready application. The supplied HTML contains duplicate `id` attributes and label `for` values that do not match the effective input IDs. The action button also contains an unnecessary anchor element. These should be corrected in a future cleanup. Input validation and more accessible feedback can also be added.

## Learning objectives

- String traversal with a loop
- Character comparison and conditional logic
- Numeric conversion
- Accumulator pattern
- DOM selection and updating input values