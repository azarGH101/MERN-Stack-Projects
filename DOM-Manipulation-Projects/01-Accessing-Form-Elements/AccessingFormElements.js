const form = document.forms.feedback;
const fruitSelect = form.elements.fruit;
const newFruitInput = document.getElementById('newFruit');
const statusMessage = document.getElementById('status');

document.getElementById('addFruitBtn').addEventListener('click', () => {
  const fruitName = newFruitInput.value.trim();

  if (!fruitName) {
    statusMessage.textContent = 'Enter a fruit name before adding an option.';
    newFruitInput.focus();
    return;
  }

  const alreadyExists = [...fruitSelect.options].some(
    (option) => option.value.toLowerCase() === fruitName.toLowerCase()
  );

  if (alreadyExists) {
    statusMessage.textContent = 'That fruit is already available in the list.';
    newFruitInput.focus();
    return;
  }

  fruitSelect.add(new Option(fruitName, fruitName));
  fruitSelect.value = fruitName;
  newFruitInput.value = '';
  statusMessage.textContent = `Added "${fruitName}" to the fruit list.`;
});

document.getElementById('removeFruitBtn').addEventListener('click', () => {
  const selectedIndex = fruitSelect.selectedIndex;

  if (selectedIndex <= 0) {
    statusMessage.textContent = 'Select a fruit option to remove first.';
    return;
  }

  const removedFruit = fruitSelect.options[selectedIndex].text;
  fruitSelect.remove(selectedIndex);
  fruitSelect.selectedIndex = 0;
  statusMessage.textContent = `Removed "${removedFruit}" from the fruit list.`;
});

form.addEventListener('change', (event) => {
  if (event.target.matches('input[name="feedType"]') && event.target.value === 'Contribution') {
    statusMessage.textContent = 'Thanks for choosing Contribution!';
  }
});

// Add a small metadata field when the browser constructs FormData.
form.addEventListener('formdata', (event) => {
  event.formData.append('formSource', 'Accessing Form Elements demo');
});

function formDataToObject(formData) {
  return [...formData.entries()].reduce((result, [key, value]) => {
    if (Object.hasOwn(result, key)) {
      result[key] = Array.isArray(result[key]) ? [...result[key], value] : [result[key], value];
    } else {
      result[key] = value;
    }
    return result;
  }, {});
}

form.addEventListener('submit', (event) => {
  event.preventDefault();

  if (!form.reportValidity()) return;

  const formData = new FormData(form);
  const queryString = new URLSearchParams(formData).toString();
  const jsonData = formDataToObject(formData);

  document.getElementById('queryOutput').textContent = queryString || '(No form values)';
  document.getElementById('jsonOutput').textContent = JSON.stringify(jsonData, null, 2);
  statusMessage.textContent = 'Form data formatted successfully. No data was sent to a server.';
});
