# DecodeLabs Frontend Development Tasks

This repository contains four frontend development projects completed during the **DecodeLabs Remote Internship Program**.

The projects show a step-by-step progression from semantic webpage structure to responsive design, JavaScript interaction, and accessible form validation.

## Repository Structure

```text
decodelabs_tasks/
├── task-1-static-layout/
│   ├── index.html
│   ├── style.css
│   └── assets/
│
├── task-2-responsive-layout/
│   ├── index.html
│   ├── style.css
│   ├── script.js
│   └── assets/
│
├── task-3-interactive-elements/
│   ├── index.html
│   ├── style.css
│   ├── script.js
│   └── assets/
│
├── task-4-form-validation/
│   ├── index.html
│   ├── style.css
│   ├── script.js
│   └── assets/
│
└── README.md
```

## Task 1: Static Web Layout

Task 1 focuses on building a clean and well-structured static webpage for a fictional software services company called **CodeCraft Solutions**.

### Main Features

- Semantic HTML structure
- Header and navigation
- Hero section
- Services section
- About section
- Contact information and footer
- External stylesheet
- CSS Grid and Flexbox
- Accessible image alternative text
- Optimized WebP image assets

### Technologies Used

- HTML5
- CSS3

## Task 2: Responsive Web Layout

Task 2 extends the original webpage by making it responsive across mobile, tablet, and desktop screen sizes.

### Main Features

- Mobile-first responsive design
- Responsive navigation
- Hamburger menu using the Popover API
- CSS media queries
- Flexible Grid and Flexbox layouts
- Fluid typography using `clamp()`
- Responsive service-card layout
- Relative CSS units
- Minimum touch-target sizing
- Responsive images
- Keyboard-accessible navigation

### Technologies Used

- HTML5
- CSS3
- JavaScript
- Popover API

## Task 3: Interactive Web Elements

Task 3 adds JavaScript-based interaction to the services section of the CodeCraft Solutions website.

### Main Features

- Interactive service cards
- Read more and Read less buttons
- Only one service card remains open at a time
- JavaScript event listeners
- DOM selection and manipulation
- Dynamic text and CSS class updates
- State management using `openCard`
- Accessible `aria-expanded` and `aria-controls` attributes
- Keyboard-friendly controls
- Three-column, two-column, and one-column responsive layouts

### Technologies Used

- HTML5
- CSS3
- JavaScript
- ARIA accessibility attributes

## Task 4: Form Design and Validation

Task 4 adds a responsive project inquiry form with custom JavaScript validation.

### Form Fields

- Full name
- Email address
- Required service
- Project description

### Main Features

- Semantic form structure
- Required-field validation
- Email-format validation using a regular expression
- Minimum-character validation
- Field-specific error messages
- Success and general error status messages
- `event.preventDefault()` form handling
- Accessible `aria-invalid`, `aria-describedby`, and `aria-live`
- Focus moves to the first invalid field
- Responsive and keyboard-accessible form design
- Form reset after successful validation

The form demonstrates frontend validation only. It does not send data to a live backend or database.

### Technologies Used

- HTML5
- CSS3
- JavaScript
- Regular Expressions
- ARIA accessibility attributes

## Quality Checks

The projects were tested using:

- Chrome DevTools
- Chrome Lighthouse
- W3C HTML Validator
- Browser Console
- Keyboard navigation
- Mobile, tablet, and desktop viewport testing

## How to Run

1. Clone or download this repository.
2. Open the folder for the task you want to review.
3. Open `index.html` in a browser, or run it through the VS Code Live Server extension.
4. Keep each task's HTML, CSS, JavaScript, and `assets` folder together so all linked resources load correctly.

## Learning Outcomes

These projects demonstrate:

- Semantic HTML
- CSS organization
- Responsive web design
- Mobile-first development
- CSS Grid and Flexbox
- JavaScript event handling
- DOM manipulation
- UI state management
- Form validation
- Accessible feedback and keyboard interaction
- Browser-based testing and debugging

## Author

**Zakaria Shahid**

Frontend Development Intern  
DecodeLabs Remote Internship Program
