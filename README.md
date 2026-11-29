# FormCraft Studio

A dynamic form builder built with React, Vite and Tailwind CSS. Design a form visually, test it in a live desktop or mobile preview, and export clean, ready-to-use **React (`.jsx`)** or **standalone HTML** code.



**Live demo:** _add your deployed link here_

## Features

- **Visual builder** – add, edit, reorder, duplicate and delete fields
- **9 field types** – Short Text, Long Text, Email, Password, Number, Date, Dropdown, Single Choice (radio) and Checkboxes
- **Starter templates** – Login Form, Sign Up Form, or start from a Blank Form
- **Field settings** – label, placeholder, helper text, required toggle, full or half width, and custom options for choice fields
- **Look and feel** – 4 colour themes and 4 corner styles (Rounded, Medium, Subtle, Square)
- **Live preview** – check the form on desktop and mobile sizes, with real validation and a success screen
- **Validation** – required fields, email format and number checks, with clear error messages
- **Code export** – copy or download `GeneratedForm.jsx`, `generated-form.html`, or plain `.txt` code
- **Auto-save** – your work survives a page refresh (stored in `sessionStorage`)
- **Responsive UI** – works on phones, tablets and desktops

## Tech Stack

| Tool | Use |
|---|---|
| React 19 | UI and state |
| Vite | Dev server and build |
| Tailwind CSS 4 | Styling |
| Lucide React | Icons |

## Getting Started

You need Node.js 20.19+ (or 22+).

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

### Build for production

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

