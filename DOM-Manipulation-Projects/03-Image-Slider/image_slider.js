// Image Slider — preview locally selected images and navigate between them.
const fileInput = document.getElementById('image-files');
const slideImage = document.getElementById('slide-image');
const emptyState = document.getElementById('empty-state');
const previousButton = document.getElementById('previous');
const nextButton = document.getElementById('next');
const clearButton = document.getElementById('clear-gallery');
const counter = document.getElementById('counter');
const statusMessage = document.getElementById('status');

let slides = [];
let currentIndex = 0;

function updateControls() {
  const hasSlides = slides.length > 0;
  previousButton.disabled = !hasSlides || currentIndex === 0;
  nextButton.disabled = !hasSlides || currentIndex === slides.length - 1;
  clearButton.disabled = !hasSlides;
  counter.textContent = hasSlides ? `${currentIndex + 1} / ${slides.length}` : '0 / 0';
  slideImage.hidden = !hasSlides;
  emptyState.hidden = hasSlides;
}

function showSlide(index) {
  if (index < 0 || index >= slides.length) return;

  currentIndex = index;
  slideImage.classList.add('changing');

  const selectedSlide = slides[currentIndex];
  slideImage.onload = () => slideImage.classList.remove('changing');
  slideImage.src = selectedSlide.url;
  slideImage.alt = selectedSlide.name;

  updateControls();
  statusMessage.textContent = `Showing image ${currentIndex + 1} of ${slides.length}: ${selectedSlide.name}`;
}

function releaseSlides() {
  slides.forEach((slide) => URL.revokeObjectURL(slide.url));
  slides = [];
  currentIndex = 0;
  slideImage.removeAttribute('src');
  slideImage.alt = '';
  updateControls();
}

fileInput.addEventListener('change', (event) => {
  const selectedFiles = Array.from(event.target.files || []);
  const imageFiles = selectedFiles.filter((file) => file.type.startsWith('image/'));

  if (imageFiles.length === 0) {
    statusMessage.textContent = 'Please choose at least one valid image file.';
    fileInput.value = '';
    return;
  }

  releaseSlides();
  slides = imageFiles.map((file) => ({
    name: file.name,
    url: URL.createObjectURL(file),
  }));

  showSlide(0);
  statusMessage.textContent = `${slides.length} image(s) added. Use the arrows to browse.`;
  fileInput.value = '';
});

previousButton.addEventListener('click', () => showSlide(currentIndex - 1));
nextButton.addEventListener('click', () => showSlide(currentIndex + 1));

clearButton.addEventListener('click', () => {
  releaseSlides();
  statusMessage.textContent = 'Gallery cleared. Choose images to start again.';
});

document.addEventListener('keydown', (event) => {
  if (event.altKey || event.ctrlKey || event.metaKey) return;
  if (event.key === 'ArrowLeft' && !previousButton.disabled) showSlide(currentIndex - 1);
  if (event.key === 'ArrowRight' && !nextButton.disabled) showSlide(currentIndex + 1);
});

window.addEventListener('beforeunload', releaseSlides);
updateControls();
