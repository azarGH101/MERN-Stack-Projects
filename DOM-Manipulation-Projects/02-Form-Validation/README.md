# Form Validation

A browser-based JavaScript form validation project. It checks a user's name, email, password, password confirmation, and acceptance of terms before displaying a success message.

## Preview

![Form Validation project preview](screenshots/form-validation-preview.svg)

## Features

- Validates a full name with a minimum of five characters.
- Checks email format using a regular expression.
- Requires a password with at least eight characters, uppercase and lowercase letters, a number, and a supported special character.
- Confirms that both password fields match.
- Requires acceptance of the terms and conditions checkbox.
- Displays field-specific validation messages.
- Focuses the first invalid field.
- Demonstrates focus, blur, input, change, cut, copy, and paste events on the name field.
- Updates a greeting while the name is typed.
- Responsive layout and accessible live error/status messages.

## Technologies

- HTML5
- CSS3
- Vanilla JavaScript
- DOM selection and form element access
- Regular expressions
- Event listeners and form submission events

## Run locally

1. Clone or download this project folder.
2. Open `FormValidation.html` in a modern browser.
3. Complete the form and select **Validate & Submit**.
4. Try invalid values to see the field-specific feedback.

No package installation or build step is required.

## Validation rules

| Field | Rule |
|---|---|
| Full name | At least 5 characters after trimming |
| Email | Must match the project's email regular expression |
| Password | 8+ characters with uppercase, lowercase, number, and one of `!@#$%^&*` |
| Confirm password | Must match the password |
| Terms | Checkbox must be selected |

## Improvements made during review

- Connected the validation script: the submitted HTML originally loaded only the input-events script, leaving the validation logic inactive.
- Moved CSS from an inline style block into a dedicated stylesheet.
- Kept input-event demonstrations in a separate JavaScript file.
- Moved validation messages to the relevant fields and used text content rather than HTML injection.
- Validated the terms checkbox once per form submission, not repeatedly inside the input loop.
- Added a correct confirm-password check and field-level accessibility attributes.
- Added a success state and reset behavior after successful validation.
- Prevented the demo from transmitting form details to a server.

## Important note

This is a frontend learning demo, not production authentication. Client-side validation can be bypassed, so real applications must repeat validation on the server and must never store or log plaintext passwords.

## Learning focus

Form element access, input events, submit events, regular expressions, conditional validation, DOM updates, accessibility, and user feedback.
