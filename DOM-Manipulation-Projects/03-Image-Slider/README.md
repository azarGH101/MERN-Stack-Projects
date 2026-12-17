# Image Slider

A responsive image slider built with HTML, CSS, and Vanilla JavaScript. Users select image files from their own device and browse them with previous/next controls.

## Preview

![Image Slider project preview](screenshots/image-slider-preview.svg)

## Features

- Select multiple image files from the device.
- Preview selected images without uploading them to a server.
- Navigate with previous and next buttons.
- Display the current slide number and total image count.
- Disable navigation at the first and last slides.
- Clear the gallery and release temporary object URLs.
- Navigate with the keyboard's left and right arrow keys.
- Handle empty or non-image file selections.
- Responsive layout and reduced-motion support.

## Technologies

- HTML5
- CSS3
- Vanilla JavaScript
- File Input API
- File objects and `URL.createObjectURL()`
- DOM manipulation and event listeners

## Run locally

1. Clone or download this project folder.
2. Open `image_slider.html` in a modern browser.
3. Select **Choose images** and pick one or more image files.
4. Use the arrow buttons or keyboard arrow keys to move through the gallery.

No package installation or build step is required.

## How it works

The file input's `change` event provides a `FileList`. The application filters for image MIME types, creates a temporary object URL for each selected file, and assigns the current URL to the image element. Navigation updates the index and image source.

When the gallery is cleared or replaced, `URL.revokeObjectURL()` releases the previous temporary URLs.

## Improvements made during review

- Replaced the incomplete original upload-and-background-image approach with a real image element and working slide display.
- Corrected navigation bounds so the index cannot become negative or exceed the final slide.
- Removed the timing-dependent fade logic that could desynchronize the current index and displayed image.
- Added visible slide counter, empty state, and clear-gallery action.
- Added validation for selected file types.
- Added keyboard navigation and accessible button labels/status announcements.
- Added object URL cleanup when replacing or clearing the gallery and when leaving the page.
- Kept images local to the browser session; no upload endpoint or server transmission is used.

## Learning focus

File input handling, FileList, object URLs, array mapping, index-based navigation, event listeners, DOM updates, keyboard events, and browser resource cleanup.
