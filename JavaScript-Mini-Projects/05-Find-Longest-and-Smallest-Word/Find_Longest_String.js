// Find the longest or shortest word in the entered text.
const textInput = document.getElementById('inptxt');
const output = document.getElementById('outtxt');
const errorMessage = document.getElementById('error-message');

function getWords() {
  const text = textInput.value.trim();

  if (!text) {
    errorMessage.textContent = 'Please enter some text before calculating.';
    output.value = '';
    textInput.focus();
    return null;
  }

  errorMessage.textContent = '';
  return text.split(/\s+/);
}

function getLongestWord() {
  const words = getWords();
  if (!words) return;

  let longest = words[0];
  for (const word of words) {
    if (word.length > longest.length) longest = word;
  }
  output.value = longest;
}

function getSmallestWord() {
  const words = getWords();
  if (!words) return;

  let smallest = words[0];
  for (const word of words) {
    if (word.length < smallest.length) smallest = word;
  }
  output.value = smallest;
}

document.getElementById('longest-btn').addEventListener('click', getLongestWord);
document.getElementById('smallest-btn').addEventListener('click', getSmallestWord);
