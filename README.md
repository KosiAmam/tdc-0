# Todo Item Card

A accessible, responsive todo task card built with vanilla HTML, CSS, and JavaScript.

## Overview

Single-card UI component built for the Frontend Wizards Stage 0 challenge. Focuses on testability, accessibility, and responsive layout.

## Features

- Live time-remaining counter that updates every 60 seconds
- Checkbox toggle that marks the task complete (strikethrough title, status update)
- Priority badge, status indicator, due date, and tag chips
- Edit and delete action buttons
- Fully keyboard navigable

## Tech Stack

- HTML5 (semantic elements: `article`, `time`, `ul`)
- CSS3 (custom properties, flexbox, `appearance: none` custom checkbox)
- Vanilla JavaScript (no dependencies)

## File Structure

```
├── index.html
├── styles.css
├── script.js
└── images/
    └── favicon-32x32.png
```

## Accessibility

- All interactive elements have visible focus styles (`focus-visible`)
- Checkbox has both `aria-label` and a visually hidden `<label>`
- SVG icons are `aria-hidden="true"`
- Time remaining uses `aria-live="polite"` for screen reader updates
- Status span updates its `aria-label` on toggle

## data-testid Reference

| Element | Value |
|---|---|
| Card root | `test-todo-card` |
| Title | `test-todo-title` |
| Description | `test-todo-description` |
| Priority badge | `test-todo-priority` |
| Due date | `test-todo-due-date` |
| Time remaining | `test-todo-time-remaining` |
| Status | `test-todo-status` |
| Checkbox | `test-todo-complete-toggle` |
| Tags list | `test-todo-tags` |
| Work tag | `test-todo-tag-work` |
| Urgent tag | `test-todo-tag-urgent` |
| Edit button | `test-todo-edit-button` |
| Delete button | `test-todo-delete-button` |

## Responsive Behaviour

- Mobile (below 400px): full-width card, buttons stretch to fill row
- Tablet and above: card capped at 440px, centered on page

## Running Locally

No build step required. Open `index.html` directly in a browser or serve with any static file server.

```bash
npx serve .
```

## Author

Koko — [GitHub](https://github.com/KosiAmam)