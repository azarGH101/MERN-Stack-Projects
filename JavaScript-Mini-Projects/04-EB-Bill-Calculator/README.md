# EB Bill Calculator

A responsive electricity bill calculator built with HTML, CSS, and vanilla JavaScript. It estimates the bill by applying progressive per-unit rates across four consumption slabs.

## Preview

![EB Bill Calculator interface preview](screenshots/eb-bill-calculator-preview.svg)

## Features

- Accepts electricity consumption in units.
- Calculates charges progressively across four slabs.
- Validates empty, negative, and non-finite input.
- Formats the result as Indian Rupees (INR) with two decimal places.
- Displays the sample rates used by the calculation.
- Responsive layout for desktop and mobile screens.
- Uses an accessible form, labels, and live result/error announcements.

## Sample slab rates

| Consumption slab | Rate |
|---|---:|
| First 50 units | ₹0.75 per unit |
| Next 100 units (51–150) | ₹1.00 per unit |
| Next 100 units (151–250) | ₹1.30 per unit |
| Above 250 units | ₹1.50 per unit |

**Important:** These are the sample rates present in the submitted learning project. They are not represented as current official Tamil Nadu or any other electricity-board tariffs. The calculator excludes fixed charges, taxes, subsidies, and other adjustments.

## Example calculation

For 180 units:

- First 50 × ₹0.75 = ₹37.50
- Next 100 × ₹1.00 = ₹100.00
- Remaining 30 × ₹1.30 = ₹39.00
- **Estimated total = ₹176.50**

## Run locally

1. Clone or download this project folder.
2. Open `EB_Bill_Calculator.html` in a modern browser.
3. Enter the units consumed and select **Calculate bill**.

No package installation or build step is required.

## Project files

- `EB_Bill_Calculator.html` — form and calculator interface.
- `EB_Bill_Calculator.css` — styling and responsive layout.
- `EB_BIll_Calculator.js` — slab calculation, validation, and INR formatting.
- `screenshots/eb-bill-calculator-preview.svg` — visual preview.

## Improvements made during review

- Added input validation for blank, negative, and invalid values.
- Reworked the slab calculation into a reusable function using a rate table and loop.
- Added two-decimal INR formatting with `Intl.NumberFormat`.
- Replaced the clickable anchor nested inside the button with a semantic form submit button.
- Added accessible labels and live feedback.
- Improved mobile responsiveness and documented that the slab values are sample rates.

## Learning focus

Conditional and iterative logic, progressive slab calculations, form submission, input validation, DOM updates, semantic HTML, and currency formatting with the JavaScript Internationalization API.
