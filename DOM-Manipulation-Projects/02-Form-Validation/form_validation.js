// Validate form fields before allowing the demo submission.
const myForm = document.forms.userData;
const statusMessage = document.getElementById('form-status');

const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*])[A-Za-z\d!@#$%^&*]{8,}$/;

const fieldRules = [
  {
    name: 'fullname',
    errorId: 'unErr',
    validate: (value) => value.trim().length >= 5,
    message: 'Enter a name with at least 5 characters.'
  },
  {
    name: 'email',
    errorId: 'mailErr',
    validate: (value) => emailRegex.test(value.trim()),
    message: 'Enter a valid email address.'
  },
  {
    name: 'password',
    errorId: 'pswdErr',
    validate: (value) => passwordRegex.test(value),
    message: 'Use 8+ characters with uppercase, lowercase, a number and a special character.'
  },
  {
    name: 'confirmpassword',
    errorId: 'cpswdErr',
    validate: (value, form) => value !== '' && value === form.elements.password.value,
    message: 'Passwords do not match.'
  }
];

function setFieldError(input, errorElement, message) {
  errorElement.textContent = message;
  input.setAttribute('aria-invalid', message ? 'true' : 'false');
}

function validateField(rule) {
  const input = myForm.elements[rule.name];
  const errorElement = document.getElementById(rule.errorId);
  const valid = rule.validate(input.value, myForm);
  setFieldError(input, errorElement, valid ? '' : rule.message);
  return valid;
}

function validateTerms() {
  const checkbox = myForm.elements.terms;
  const errorElement = document.getElementById('termsErr');
  const valid = checkbox.checked;
  errorElement.textContent = valid ? '' : 'Please accept the terms and conditions.';
  checkbox.setAttribute('aria-invalid', valid ? 'false' : 'true');
  return valid;
}

myForm.addEventListener('submit', (event) => {
  event.preventDefault();
  statusMessage.textContent = '';

  const fieldResults = fieldRules.map(validateField);
  const termsValid = validateTerms();
  const isValid = fieldResults.every(Boolean) && termsValid;

  if (!isValid) {
    statusMessage.textContent = 'Please correct the highlighted fields.';
    const firstInvalid = myForm.querySelector('[aria-invalid="true"]');
    firstInvalid?.focus();
    return;
  }

  statusMessage.textContent = 'Validation successful! Your details passed the checks.';
  myForm.reset();
  fieldRules.forEach((rule) => {
    const input = myForm.elements[rule.name];
    setFieldError(input, document.getElementById(rule.errorId), '');
  });
  validateTerms();
});
