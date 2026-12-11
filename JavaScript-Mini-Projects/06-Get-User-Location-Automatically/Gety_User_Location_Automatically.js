// Request the user's location only after an explicit button click.
const locationButton = document.getElementById('getLocation');
const statusMessage = document.getElementById('status');
const coordinatesPanel = document.getElementById('coordinates');

function showPosition(position) {
  const { latitude, longitude, accuracy } = position.coords;

  document.getElementById('latitude').textContent = latitude.toFixed(6);
  document.getElementById('longitude').textContent = longitude.toFixed(6);
  document.getElementById('accuracy').textContent = `±${Math.round(accuracy)} metres`;

  coordinatesPanel.hidden = false;
  statusMessage.textContent = 'Location retrieved successfully.';
  locationButton.disabled = false;
  locationButton.textContent = 'Refresh My Location';
}

function showError(error) {
  const messages = {
    1: 'Location permission was denied. Allow location access in your browser settings and try again.',
    2: 'Your location is currently unavailable. Check your device location settings and try again.',
    3: 'The location request timed out. Please try again.',
  };

  statusMessage.textContent = messages[error.code] || 'An unexpected error occurred while retrieving your location.';
  locationButton.disabled = false;
  locationButton.textContent = 'Try Again';
}

function getUserLocation() {
  coordinatesPanel.hidden = true;

  if (!('geolocation' in navigator)) {
    statusMessage.textContent = 'Geolocation is not supported by this browser.';
    return;
  }

  if (!window.isSecureContext) {
    statusMessage.textContent = 'Location access requires a secure context (HTTPS or localhost).';
    return;
  }

  locationButton.disabled = true;
  locationButton.textContent = 'Getting Location…';
  statusMessage.textContent = 'Waiting for browser permission and location data…';

  navigator.geolocation.getCurrentPosition(showPosition, showError, {
    enableHighAccuracy: true,
    timeout: 10000,
    maximumAge: 0,
  });
}

locationButton.addEventListener('click', getUserLocation);
