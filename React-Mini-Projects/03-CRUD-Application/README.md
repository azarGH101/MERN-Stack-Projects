# React CRUD Record Manager

A responsive record-management application built with React. Users can create, read, update, delete, and search records using component-based UI and reducer-driven state management.

## Features

- Create records with name, age, and city.
- Display records in a structured table.
- Edit an existing record in a modal form.
- Delete records.
- Search by name, age, or city.
- Validate required fields and age range.
- Show a helpful empty state when no records match.
- Use stable record IDs rather than array positions.
- Responsive layout and accessible form labels/dialog semantics.

## Technologies

- React 18
- JavaScript (ES6+)
- `useReducer` for centralized CRUD state transitions
- `useState` for form, modal, and search state
- `useMemo` for derived search results
- React components and props
- CSS3
- Vite

## Run locally

Requires Node.js and npm.

```bash
npm install
npm run dev
```

Open the local development URL shown by Vite. For a production build:

```bash
npm run build
npm run preview
```

## Application structure

```text
src/
├── components/
│   ├── PopupForm.jsx
│   └── RecordTable.jsx
├── CRUDApplication.jsx
├── main.jsx
└── index.css
```

## State management

The `recordsReducer` handles three actions: add, update, and delete. Each record receives a stable unique ID. Search results are derived from the source records with `useMemo`, avoiding a second state variable that could become out of sync.

## Improvements made during review

- Fixed the age-search bug: age is numeric, so the original `item.age.includes(...)` could throw a runtime error. The updated code converts age to a string before searching.
- Replaced serial-number identity with stable record IDs, preventing duplicate IDs after deleting a row and adding another.
- Removed unused imports and redundant derived state.
- Added form validation for required fields and age range.
- Added empty-search results, modal close handling, Escape-key support, and focus on the first field.
- Added responsive styling and accessible labels.

## Current limitations

Records are held in React memory only. Refreshing the page resets the sample data. Persistence, backend API integration, authentication, and pagination are not included in this mini project.

## Learning focus

CRUD operations, reducer patterns, controlled forms, component communication through props, derived state, validation, stable list keys, and search filtering.
