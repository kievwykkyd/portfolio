# Cholo Magbaril — Personal Portfolio Website (IT 110 Final Project)

A clean, responsive personal portfolio website built with semantic **HTML5**, modular **CSS3** (Flexbox, CSS Grid, custom properties, and responsive media queries), and **Vanilla JavaScript**.

## Live Demo

- **Vercel Live Demo:** `https://.vercel.app`

## Features

- **Responsive Two-Column Split Layout:** Sticky left sidebar on desktop (`>= 1024px`) with Name, Role, Tagline, animated section navigation links, and social links; single-column layout with sticky section headers on tablets and mobile screens down to `375px`.
- **Animated Scrollspy Navigation:** Automatically updates the active sidebar indicator line as you scroll through **About**, **Skills & Projects**, and **Contact**.
- **Desktop Project Card Hover Focus:** Hovering or focusing a project card on desktop highlights it and subtly dims sibling cards for focused readability.
- **Categorized Skills & Featured Projects:** Showcases technical skills with translucent teal pill badges and detailed cards for the **Student Task Reminder System**, **Gaming Landing Page**, and **SafeWatch CV** (linked to its [GitHub repository](https://github.com/kievwykkyd/safewatch-cv)).
- **Real-Time Contact Form Validation:** Inline validation for Name, Email, and Message with accessible `aria-invalid` / `aria-live` feedback and a validated confirmation state with an **Open in Email App** action.
- **Zero Dependencies & Ready for Vercel:** Pure static HTML/CSS/JS with custom SVG assets and no build step required.

## Tech Stack

- **Markup:** Semantic HTML5 (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`)
- **Styling:** External CSS3 with CSS Custom Properties, Flexbox, CSS Grid, and Media Queries
- **Scripting:** Vanilla JavaScript (`IntersectionObserver`, `matchMedia`, and DOM validation)
- **Typography:** [Inter](https://fonts.google.com/specimen/Inter) via Google Fonts
- **Hosting:** Ready for direct deployment on [Vercel](https://vercel.com/)

## Project Structure

```text
IT110/
├── assets/
│   └── images/
│       ├── favicon.svg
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
