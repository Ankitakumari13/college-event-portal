<div align="center">

# 🎉 Utsav 2027

### A responsive, dark purple college festival portal

Browse events · Register in a minute · Count down to the fest

<br>

[![Live Demo](https://img.shields.io/badge/🌐_Live_Demo-Open_Website-8b5cf6?style=for-the-badge)](https://gilded-toffee-7e0dc7.netlify.app)
[![Source Code](https://img.shields.io/badge/💻_Source_Code-GitHub-1d1238?style=for-the-badge&logo=github)](https://github.com/Ankitakumari13/college-event-portal)

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![Netlify](https://img.shields.io/badge/Hosted_on-Netlify-00C7B7?style=flat-square&logo=netlify&logoColor=white)
![Responsive](https://img.shields.io/badge/Design-Responsive-8b5cf6?style=flat-square)
![No Frameworks](https://img.shields.io/badge/Dependencies-None-34d3c5?style=flat-square)

<br>

<img src="screenshots/home-desktop.png" alt="Utsav 2027 homepage on desktop" width="92%">

</div>

---

## 📑 Table of contents

- [About the project](#-about-the-project)
- [Screenshots](#-screenshots)
- [Features](#-features)
- [Tech stack](#-tech-stack)
- [How the portal works](#-how-the-portal-works)
- [Design system](#-design-system)
- [Responsive design](#-responsive-design)
- [Accessibility](#-accessibility)
- [Form validation rules](#-form-validation-rules)
- [Project structure](#-project-structure)
- [Run it locally](#-run-it-locally)
- [Deployment](#-deployment)
- [What I learned](#-what-i-learned)
- [Future improvements](#-future-improvements)
- [Author](#-author)

---

## 🎯 About the project

**Utsav 2027** is an event management website for a college festival, built as **Milestone Project 1** of the GUVI | HCL program.

The goal was simple: give students one place to see what is happening, pick their events and sign up without confusion. The site shows a live countdown, a rotating announcement bar, filterable event cards with seats left, a validated registration form, a gallery and a contact page.

Everything is written in plain **HTML5, CSS3 and vanilla JavaScript**, with no frameworks and no libraries.

| | |
| --- | --- |
| 🌐 **Live website** | https://gilded-toffee-7e0dc7.netlify.app |
| 📁 **Repository** | https://github.com/Ankitakumari13/college-event-portal |
| 🏷️ **Project** | Milestone Project 1 – Responsive College Event Portal |

---

## 📸 Screenshots

### Homepage (desktop)
<img src="screenshots/home-desktop.png" alt="Homepage with live countdown" width="100%">

### Event listings with filters (desktop)
<img src="screenshots/events-desktop.png" alt="Event cards with category filters and search" width="100%">

### Mobile view
<div align="center">
<img src="screenshots/mobile-view.jpeg" alt="Mobile homepage with menu button" width="300">
</div>

---

## ✨ Features

| Section | What it does |
| --- | --- |
| 🏠 **Homepage** | Big festival title, **live countdown** to the start date, rotating announcements bar and live stats for events, seats left and registrations |
| 🗂️ **Event listings** | 9 events as cards with **category filters** (Technical, Cultural, Sports), a **search box** and a **seats-left counter** that updates as people register |
| 📅 **Festival schedule** | A table of every event, automatically sorted by day and time |
| 📝 **Registration form** | Field-by-field validation with clear error messages, a **confirmation code** on success, and protection against **duplicate registrations** and **full events** |
| 🖼️ **Event gallery** | A grid of festival highlights that opens in a popup using the native `<dialog>` element |
| ✉️ **Contact page** | Validated message form with venue and helpdesk details |
| 📱 **Mobile-friendly** | Fluid layout that reflows from desktop to phone, with a menu button on small screens |

---

## 🧰 Tech stack

| Layer | What is used |
| --- | --- |
| **HTML5** | Semantic elements (`header`, `nav`, `main`, `section`, `footer`, `dialog`), form inputs, ARIA labels |
| **CSS3** | Custom properties (variables), Grid, Flexbox, media queries, gradients, blur and glow effects, hover and focus states |
| **JavaScript** | DOM manipulation, event handling, form validation, `localStorage`, `IntersectionObserver`, timers |
| **Fonts** | Bricolage Grotesque and Figtree from Google Fonts, with system font fallbacks |
| **Hosting** | Netlify |

---

## ⚙️ How the portal works

All content comes from **one data array** in `script.js`. The event cards, the schedule table and the registration drop-down are created from that single source with DOM methods, so changing an event in one place updates the whole site.

```mermaid
flowchart LR
    A[Events array in script.js] --> B[Event cards]
    A --> C[Schedule table]
    A --> D[Registration drop-down]
    E[Category filter and search] --> B
    F[Registration form] -->|valid| G[Save to localStorage]
    G --> H[Seats left update]
    G --> I[Confirmation code]
    H --> B
    H --> D
```

**Key behaviours**

- 🔍 **Filter and search:** the buttons and the search box re-render the cards instantly.
- 💺 **Seat tracking:** each successful registration reduces the seats left, and a full event disables its Register button.
- 💾 **Saved on the device:** registrations are kept in the browser's `localStorage`, so they stay after a refresh. There is no server, so they are not shared between visitors.
- ⏳ **Countdown:** a timer updates every second until the festival starts on **19 February 2027**.
- 📢 **Announcements:** the notice bar changes message every 5 seconds.
- 🧭 **Smart navigation:** the menu highlights the section you are currently viewing.

---

## 🎨 Design system

A deep purple theme with glowing gradients, built from CSS variables so the whole look can be changed in one place.

| Role | Colour | Hex |
| --- | --- | --- |
| Background | Deep purple | `#120a24` |
| Cards | Dark violet | `#1d1238` |
| Primary accent | Violet | `#8b5cf6` |
| Secondary accent | Magenta | `#d946ef` |
| Highlight | Gold | `#ffc83d` |
| Technical tag | Teal | `#34d3c5` |
| Cultural tag | Pink | `#ff6fae` |
| Text | Soft white | `#f3ecff` |

**Effects used:** gradient headline text, blurred glowing blobs behind the hero, frosted-glass countdown boxes, cards that lift and glow on hover, and gradient buttons.

---

## 📱 Responsive design

- Cards, gallery tiles and form fields use **CSS Grid with `auto-fit`**, so they move from one column on phones to four on large screens without extra code.
- Below **760px** the navigation turns into a **Menu** button.
- The schedule table scrolls sideways inside its own box, so the page itself never scrolls sideways.
- Layout respects the safe areas of phones with notches.
- Tested on a laptop browser and on a phone.

---

## ♿ Accessibility

- Semantic HTML landmarks for easy navigation
- Every form field has a label, and error messages are tied to their fields
- Visible keyboard focus outlines
- Status messages use `aria-live` so screen readers announce them
- Animations are switched off for users who prefer reduced motion

---

## ✅ Form validation rules

**Registration form**

| Field | Rule |
| --- | --- |
| Full name | At least 3 characters |
| College email | Valid email format |
| Mobile number | 10 digits, starting with 6, 7, 8 or 9 |
| Roll number | At least 4 characters |
| Year of study | Must be selected |
| Event | Must be selected and not full |
| ID card tick box | Must be ticked |
| Duplicate check | Same email cannot register twice for the same event |

**Contact form:** name (2+ characters), valid email and a message of at least 10 characters.

---

## 📂 Project structure

```
college-event-portal/
├── index.html          # page structure and content sections
├── style.css           # theme, layout and responsive rules
├── script.js           # event data, rendering, validation, countdown
├── screenshots/        # images used in this README
│   ├── home-desktop.png
│   ├── events-desktop.png
│   └── mobile-view.jpeg
└── README.md           # project documentation
```

---

## 🚀 Run it locally

```bash
# 1. Clone the repository
git clone https://github.com/Ankitakumari13/college-event-portal.git

# 2. Open the folder
cd college-event-portal

# 3. Open index.html in your browser (double-click it)
```

No installation and no build step are needed.

---

## 🌐 Deployment

The site is deployed on **Netlify**: https://gilded-toffee-7e0dc7.netlify.app

To deploy your own copy:

1. Log in at [netlify.com](https://app.netlify.com) with GitHub.
2. Choose **Add new project → Import an existing project**.
3. Select this repository and leave the build settings empty.
4. Click **Deploy**.

GitHub Pages also works: **Settings → Pages → Deploy from a branch → main → / (root)**.

---

## 📚 What I learned

- Structuring a multi-section page with **semantic HTML5**
- Building a themed, reusable design with **CSS variables, Grid and Flexbox**
- Making a layout **responsive** with media queries and flexible grids
- Creating the whole UI from data using **JavaScript DOM manipulation**
- Writing **form validation** with helpful error messages
- Saving data in the browser with **localStorage**
- Publishing a project with **Git, GitHub and Netlify**

---

## 🔮 Future improvements

- [ ] Connect the forms to a backend such as Firebase so registrations are shared
- [ ] Replace the gallery tiles with real festival photos
- [ ] Add an admin page to see registrations for each event
- [ ] Send a confirmation email after registering
- [ ] Add a light theme toggle

---

## 👩‍💻 Author

**Ankita Kumari**
B.Tech Computer Science (Data Science), ABES Engineering College

[![GitHub](https://img.shields.io/badge/GitHub-Ankitakumari13-181717?style=flat-square&logo=github)](https://github.com/Ankitakumari13)

<div align="center">

⭐ If you liked this project, please give the repository a star!

</div>
