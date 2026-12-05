# Cholo Magbaril — Personal Portfolio Website

A clean, responsive personal portfolio website built with semantic **HTML5**, modular **CSS3** (Flexbox, CSS Grid, custom properties, and responsive media queries), and **Vanilla JavaScript**, featuring a dark slate (`#0f172a`) and teal (`#5eead4`) design system.

## Live Demo

- **Vercel Live Demo:** [https://cholo-magbaril.vercel.app/](https://cholo-magbaril.vercel.app/)

## Key Features

- **Responsive Split-Screen Layout:** Sticky left sidebar on desktop (`>= 1024px`) with Name, Role, Tagline, animated section navigation links, and social links; single-column layout with sticky section headers on tablets and mobile screens down to `375px`.
- **Scroll-Spy Navigation:** Automatically updates the active sidebar indicator line via `IntersectionObserver` as you scroll through **About**, **Skills & Projects**, **Certifications**, and **Contact**.
- **Categorized Skills & Project Hover Focus:** Displays categorized skill pills alongside featured cards for the **Student Task Reminder System**, **Gaming Landing Page**, and **SafeWatch CV** (linked to its [GitHub repository](https://github.com/kievwykkyd/safewatch-cv)), with desktop hover focus dimming sibling cards.
- **Sololearn Certifications Showcase:** Showcases **Introduction to HTML**, **Introduction to CSS**, and **Introduction to JavaScript** certificates with 16:10 thumbnail previews, issue dates, and certificate IDs.
- **Real-Time Contact Form Validation:** Inline validation for Name, Email, and Message with accessible `aria-invalid` / `aria-live` feedback and a validated confirmation state with an **Open in Email App** action.

## Tech Stack

- **Markup:** Semantic HTML5 (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`)
- **Styling:** External CSS3 with CSS Custom Properties, Flexbox, CSS Grid, and Media Queries
- **Scripting:** Vanilla JavaScript (`IntersectionObserver`, `matchMedia`, and DOM validation)
- **Typography:** [Inter](https://fonts.google.com/specimen/Inter) via Google Fonts
- **Hosting:** Deployed on [Vercel](https://vercel.com/)

## Project Folder Structure

```text
IT110/
├── assets/
│   └── images/
│       ├── css_certificate.jpg
│       ├── favicon.svg
│       ├── html_certificate.jpg
│       ├── js_certificate.jpg
│       ├── project-gaming-landing.svg
│       ├── project-safewatch-cv.svg
│       └── project-task-reminder.svg
├── css/
│   └── style.css
├── js/
│   └── main.js
├── .gitignore
├── index.html
└── README.md
```

## Running Locally

Because this is a pure static site with no build step, you can preview it immediately:

1. Open the folder in **Visual Studio Code** and start **Live Server**, or
2. Serve it from the terminal using any static file server (for example `npx serve .` or `python -m http.server 8080`).

## Deploying to Vercel

1. Push this repository to **GitHub**.
2. Import the repository in the **Vercel Dashboard**.
3. Keep the framework preset as **Other** (no build command or output directory override needed) and click **Deploy**.
