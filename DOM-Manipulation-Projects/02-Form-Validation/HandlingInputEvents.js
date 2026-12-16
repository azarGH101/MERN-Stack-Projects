// Demonstrate common input events and form element access.
const myForm = document.forms.userData;
const nameElement = myForm.elements.fullname;
const welcomeElement = document.getElementById('welcome');

nameElement.addEventListener('focus', () => {
  nameElement.dataset.focused = 'true';
});

nameElement.addEventListener('blur', () => {
  delete nameElement.dataset.focused;
});

nameElement.addEventListener('input', (event) => {
  welcomeElement.textContent = event.target.value.trim()
    ? `Hello ${event.target.value.trim()}, `
    : '';
});

nameElement.addEventListener('change', () => {
  // The change event fires when the edited value is committed.
});

nameElement.addEventListener('cut', () => {
  // Demonstrates the cut event.
});

nameElement.addEventListener('copy', () => {
  // Demonstrates the copy event.
});

nameElement.addEventListener('paste', () => {
  // Demonstrates the paste event.
});
