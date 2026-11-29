# FormCraft Studio

A dynamic form builder built with React, Vite, and Tailwind CSS. Create forms visually, test them in desktop or mobile preview, and export React (`.jsx`) or HTML code.

## Features

- Add, edit, reorder, duplicate, and delete form fields
- 9 field types: Short Text, Long Text, Email, Password, Number, Date, Dropdown, Single Choice, and Checkboxes
- Starter templates: Login Form, Sign Up Form, and Blank Form
- Field customization: label, placeholder, helper text, required toggle, full/half width, and choice options
- 4 color themes and 4 border styles (Rounded, Medium, Subtle, Square)
- Live desktop (1440px) and mobile (390px) preview with validation
- Export or copy code as `GeneratedForm.jsx`, `generated-form.html`, or `.txt`
- Auto-saves current form in `sessionStorage` on page refresh

## Tech Stack

- React 19
- Vite
- Tailwind CSS 4
- Lucide React

## Run Locally

Requires Node.js 20.19+ (or 22+).

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Build

```bash
npm run build
npm run preview
```

The production files are created in the `dist/` folder.

## How to Use

1. **Builder** – pick a template or start blank, then add and customise fields.
2. **Preview** – test the form on desktop and mobile sizes.
3. **Code Export** – choose React or HTML, then copy or download the code.

## Project Structure

```
src/
├── App.jsx                         # Main state: form data, active tab, auto-save
├── main.jsx                        # App entry point
├── index.css                       # Tailwind setup and fonts
├── components/
│   ├── TopBar.jsx                  # Header and tab navigation
│   ├── BuilderWorkspace.jsx        # Form builder screen
│   ├── PreviewWorkspace.jsx        # Live preview, validation, success screen
│   ├── CodeExportWorkspace.jsx     # Code viewer, copy and download
│   └── Logo.jsx
├── data/
│   └── formTemplates.js            # Field types, themes, border styles, templates
└── utils/
    ├── codeGenerator.js            # Generates React and HTML code
    └── formHelpers.js              # Validation and initial values
```

## Deployment

Works on any static host. On Vercel or Netlify:

- Build command: `npm run build`
- Output directory: `dist`

## Notes

- The exported HTML uses the Tailwind CDN, which is meant for quick demos. Use a proper Tailwind build for production sites.
- The exported React code logs form values to the console. Connect it to your own API to save submissions.

