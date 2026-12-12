# 🎉 Utsav 2027 – Responsive College Event Portal

A responsive, dark purple event management website for a college festival. Visitors can check announcements, browse and filter events, register for events, view a photo gallery and contact the organisers. It is built with plain **HTML5, CSS3 and JavaScript**, with no frameworks or libraries.

> **Milestone Project 1** – GUVI | HCL

🔗 **Live website:** https://ankitakumari13.github.io/college-event-portal/
📁 **Repository:** https://github.com/Ankitakumari13/college-event-portal

---

## 📸 Screenshots

_Add screenshots of your live site here. Upload the images to the repo, then link them like this:_

```md
![Homepage](screenshots/home.png)
![Events](screenshots/events.png)
![Mobile view](screenshots/mobile.png)
```

---

## ✨ Features

| Section | What it does |
| --- | --- |
| **Homepage** | Festival title, live countdown to the start date, rotating announcements bar and live statistics (events, seats left, registrations) |
| **Event listings** | 9 events as cards, with category filters (Technical, Cultural, Sports), a search box and a seats-left counter |
| **Festival schedule** | A table of all events sorted by day and time |
| **Event registration form** | Validated form with a confirmation code on success. Blocks duplicate registrations and full events |
| **Event gallery** | Grid of highlight tiles that open in a popup window |
| **Contact page** | Validated message form and venue details |
| **Mobile-friendly design** | Fluid layout, hamburger menu on small screens and readable text at every size |

## 🧰 Tech stack

- **HTML5:** semantic elements (`header`, `nav`, `main`, `section`, `footer`, `dialog`), form inputs, ARIA labels
- **CSS3:** custom properties (variables), Grid, Flexbox, media queries, gradients, blur and glow effects, hover and focus states
- **JavaScript (vanilla):** DOM manipulation, event handling, form validation, `localStorage`, `IntersectionObserver`, timers

## 📂 Project structure

```
college-event-portal/
├── index.html    # page structure and content sections
├── style.css     # theme, layout and responsive rules
├── script.js     # event data, rendering, validation, countdown
└── README.md     # project documentation
```

## 🚀 Run it locally

1. Download or clone the repository:
   ```bash
   git clone https://github.com/Ankitakumari13/college-event-portal.git
   ```
2. Open the folder and double-click `index.html`. It opens in your browser.

No installation or build step is needed.

## ⚙️ How it works

- **Events data:** all events are stored in an array in `script.js`. The event cards, the schedule table and the registration drop-down are created from this one array using DOM methods.
- **Filtering and search:** the category buttons and search box re-render the cards instantly.
- **Registration:** after a valid submission, the details are saved in the browser's `localStorage`. Seats left update and stay saved on the same device. There is no server, so registrations are not shared between visitors.
- **Countdown:** a timer updates every second until the festival starts on 19 February 2027.
- **Announcements:** the notice bar at the top rotates through messages every 5 seconds.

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

**Contact form:** name (2+ characters), valid email, and a message of at least 10 characters.

## 📱 Responsive design

- Event cards, gallery and form fields use CSS Grid with `auto-fit`, so they reflow from 1 column on phones to several columns on desktops.
- Below **760px** the navigation turns into a menu button.
- Wide tables scroll sideways inside their own box, so the page itself never scrolls sideways.
- Animations respect the user's reduced-motion setting.

## 🌐 Deployment

The site is hosted with **GitHub Pages** from the `main` branch (root folder).

## 🎯 Skills demonstrated

- HTML5
- CSS3
- Responsive design
- JavaScript DOM manipulation

## 🔮 Future improvements

- Connect the forms to a backend or a service such as Firebase or Formspree
- Replace the gallery tiles with real festival photos
- Add an admin page to see registrations for each event
- Send a confirmation email after registration

## 👩‍💻 Author

**Ankita Kumari**
GitHub: [@Ankitakumari13](https://github.com/Ankitakumari13)
