# Utsav 2027 – Responsive College Event Portal

Milestone Project 1 (HTML5, CSS3, JavaScript Fundamentals)

A responsive event management portal for a college festival. Visitors can read announcements, browse and filter events, register for an event, view a photo gallery and contact the organisers.

**Live website:** _add your GitHub Pages / Netlify link here_
**Repository:** _add your GitHub repo link here_

## Features

| Page / section | What it does |
| --- | --- |
| Homepage | Festival title, live countdown, rotating announcements, live stats |
| Event listings | 9 events with category filters, search, seats-left counter and a schedule table |
| Event registration form | Validates name, email, mobile, roll number, year, event and consent; blocks duplicates and full events; shows a confirmation code |
| Event gallery | Tile grid that opens each item in a popup (`<dialog>`) |
| Contact page | Validated message form and venue details |
| Mobile-friendly design | Fluid grid, hamburger menu below 760px, dark purple theme, keyboard focus styles, reduced-motion support |

## Tech stack

- **HTML5:** semantic tags (`header`, `nav`, `main`, `section`, `footer`, `dialog`), form inputs and ARIA labels
- **CSS3:** custom properties, grid, flexbox, media queries, gradients and glow effects
- **JavaScript (vanilla):** DOM manipulation, event handling, form validation, `localStorage`, `IntersectionObserver`

## Project structure

```
college-event-portal/
├── index.html   # page structure
├── style.css    # all styling and responsive rules
├── script.js    # events data, rendering, validation, countdown
└── README.md
```

## Run locally

1. Download or clone the repository.
2. Open `index.html` in any modern browser. No build step or install is needed.

## Deploy (GitHub Pages)

1. Push the files to a GitHub repository.
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`, then save.
4. After a minute, the site is live at `https://<your-username>.github.io/<repo-name>/`.

## How it works

- Events live in an array in `script.js`. Cards, the schedule table and the registration drop-down are all built from it with DOM methods.
- Registrations are saved in the browser's `localStorage`, so seat counts update and persist on the same device. There is no server, so registrations are not shared between visitors.
- All form fields are checked in JavaScript, and each error message appears under its field.

## Skills demonstrated

HTML5, CSS3, responsive design, JavaScript DOM manipulation.

## Possible improvements

- Connect the forms to a backend or a service such as Formspree or Firebase
- Replace the gallery tiles with real festival photos
- Add an admin view to see registrations by event

## Author

Ankita Kumari
