# Accessing Form Elements with JavaScript

A hands-on DOM manipulation project demonstrating how to access, read, update, and serialize HTML form controls with Vanilla JavaScript.

## Preview

![Accessing Form Elements project preview](screenshots/accessing-form-elements-preview.svg)

## Features

- Accesses the form through `document.forms.feedback`.
- Reads text and email inputs.
- Handles radio buttons and checkbox groups.
- Reads the selected option from a `select` element.
- Dynamically adds and removes fruit options.
- Uses event delegation through a parent-level `change` listener for feedback-type selection.
- Creates a `FormData` object from the form.
- Converts form values into a URL query string using `URLSearchParams`.
- Converts form values into JSON while preserving multiple values with the same field name.
- Demonstrates the `formdata` event by appending a metadata field.
- Validates required form fields using native browser validation.
- Responsive layout for desktop and mobile.

## Technologies

- HTML5
- CSS3
- Vanilla JavaScript
- DOM selection and manipulation
- FormData API
- URLSearchParams API
- Browser form validation and events

## Run locally

1. Clone or download this project folder.
2. Open `AccessingFormElements.html` in a modern browser.
3. Fill in the form and try the radio buttons, checkboxes, and fruit selector.
4. Add or remove fruit options.
5. Submit the form to view its query-string and JSON representations.

No package installation or build step is required.

## Important implementation notes

- The form data is formatted and displayed locally. This demo does not transmit personal information to a server.
- The original learning files included example XHR and Fetch calls to public demonstration endpoints. Those hard-coded network requests are not part of the runnable version, because a form containing personal details should not be sent to an unrelated test endpoint.
- Repeated checkbox values are preserved as arrays in the JSON output rather than being overwritten.
- Fruit options are checked for blank or duplicate names before they are added.
- The placeholder option cannot be removed.

## Learning focus

Selecting form controls, reading radio and checkbox values, working with select options, dynamically creating and removing options, handling form events, using FormData methods, and serializing form data as query strings and JSON.
