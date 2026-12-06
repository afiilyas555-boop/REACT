# ILiAS AFI — Personal Portfolio

A responsive personal portfolio built with React and JSX to present my profile, education, technical skills, services, projects, achievements, and contact information.

## About

**ILiAS AFI** is a Software Developer and Digital Development student based in Meknes, Morocco. This portfolio showcases my learning journey and selected projects.

## Built With

- React
- JavaScript (ES6+)
- JSX
- CSS embedded inside a React component
- React Hooks (`useState`, `useEffect`)
- HTML5
- Git and GitHub

## Features

- Modern dark-purple design with a light-mode option
- Responsive layout for desktop, tablet, and mobile
- Sticky navigation and mobile menu
- Hero section with typing effect and profile photo
- About and education sections
- Skills with visual proficiency bars
- Services cards
- Project cards with screenshots, technology tags, GitHub links, and available live demos
- Currently Learning section
- Orange Digital Center Champions 2026 participation
- GitHub statistics cards and contribution graph from public third-party services
- Languages and interests
- Contact links for email, WhatsApp, LinkedIn, and GitHub
- WhatsApp message suggestions
- Scroll-reveal effects and loading animation
- Reduced-motion support

## Projects Featured

### 1. PIE Platform
An educational platform featuring structured learning content, entrepreneur stories, educational videos, and PDF resources.

- Stack: HTML5, CSS3, JavaScript
- GitHub: https://github.com/afiilyas555-boop/pie-educational-platform
- Live demo: https://afiilyas555-boop.github.io/pie-educational-platform/

### 2. Habit Tracker
A monthly habit-tracking application with custom habits, progress summaries, streaks, notes, themes, and browser-local storage.

- Stack: HTML5, CSS3, Vanilla JavaScript, LocalStorage, JSON
- GitHub: https://github.com/afiilyas555-boop/Habit_tracker
- Live demo: Not currently provided

### 3. Gestion d'École
An education-management project currently under development. The portfolio currently describes its student login interface and school-related interface only. Additional functionality should be documented after it is implemented.

- Stack: PHP, MySQL, HTML, CSS, JavaScript
- GitHub: https://github.com/afiilyas555-boop/PIE_PROJECT
- Status: In Progress

### 4. TaskFlow
A simple task manager that supports adding, completing, deleting, and filtering tasks, with browser-local storage.

- Stack: HTML5, CSS3, JavaScript, LocalStorage
- GitHub: https://github.com/afiilyas555-boop/My-first-project-with-the-help-of-AI
- Live demo: https://afiilyas555-boop.github.io/My-first-project-with-the-help-of-AI/

## Project Structure

```text
src/
├── App.jsx
├── GlobalStyles.jsx
├── data.jsx
└── assets.jsx
```

- **`App.jsx`** — Main React component. It assembles the page sections, manages interactive state, and contains the page structure.
- **`GlobalStyles.jsx`** — Defines the global CSS rules, layout, responsive breakpoints, themes, animations, and component styles. Styles are returned through a React `<style>` element, so a separate CSS file is not required.
- **`data.jsx`** — Holds editable content arrays such as projects, skills, services, learning topics, languages, and interests.
- **`assets.jsx`** — Holds image data used by the portfolio, including the profile photo and project screenshots.

## Getting Started

This source folder is intended to be used inside an existing React project created with Vite.

### 1. Create a Vite React project (if you do not already have one)

```bash
npm create vite@latest ilias-portfolio -- --template react
cd ilias-portfolio
npm install
```

### 2. Add the portfolio files

Copy the four JSX files into the project's `src` folder:

```text
src/
  App.jsx
  GlobalStyles.jsx
  data.jsx
  assets.jsx
```

Replace the starter `App.jsx` with the supplied portfolio version.

### 3. Check `src/main.jsx`

Make sure the entry file renders `App`:

```jsx
import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
```

### 4. Run the development server

```bash
npm run dev
```

Open the local URL printed in the terminal by Vite.

## Updating Portfolio Content

Most text and project information can be edited in `src/data.jsx`.

- Update project titles, descriptions, technologies, status, GitHub URLs, and demo URLs in the `projects` array.
- Update skill names, levels, and visual bar values in the `skills` array.
- Update service cards in `services`.
- Update topics in `learning`.
- Update language levels in `languages`.
- Update interests in `interests`.

The WhatsApp number, suggested messages, contact links, navigation, and most section text are currently defined in `src/App.jsx`.

The images are stored in `src/assets.jsx`. Replace the relevant image data there if you want to use different photos or screenshots.

## Important Notes

- The GitHub statistics and contribution graph are loaded from public third-party image services. They may occasionally be unavailable or rate-limited.
- Habit Tracker and TaskFlow use browser `LocalStorage` in their own applications; this portfolio does not provide a backend for those projects.
- Gestion d'École is marked as **In Progress**. Do not describe planned features as completed functionality until they are implemented.
- A CV download is not included because a final CV PDF has not yet been supplied.
- No separate To-Do List project is included. TaskFlow is presented as its own project.
- Review contact details and all public links before publishing the portfolio.

## Contact

- **Email:** afiilyas555@gmail.com
- **WhatsApp:** +212 625 001 113
- **LinkedIn:** https://www.linkedin.com/in/ilias-afi-4818653b3
- **GitHub:** https://github.com/afiilyas555-boop

---

Made with React by **ILiAS AFI**.
