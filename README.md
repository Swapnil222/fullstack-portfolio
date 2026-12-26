# Full Stack Portfolio — Swapnil Sahu

A modern, dark-themed developer portfolio built with **React 19**, **Vite 5**, **Motion**, and **Lucide Icons**. Designed with clean component architecture, centralized verified data, accessibility support, and automated data-integrity checks.

![Full Stack Portfolio Preview](docs/preview.png)

## Key Features

- **Data-Driven Architecture:** All profile metadata, skills, projects, experience, and engineering principles live in [`src/data/portfolioData.js`](src/data/portfolioData.js) for clean separation from UI components.
- **Interactive Hero & Project Showcase:** Switchable Hero code/architecture tabs (`developer.js` / `architecture.js`), 5-project showcase roadmap, category filtering with live counts, and expandable architecture decision drawers.
- **Scroll Progress & Navigation:** Top reading progress indicator, sticky scroll-spy navbar, Escape-accessible mobile menu drawer, and one-click email copy feedback.
- **Accessibility & Quality:** Skip-to-content link, semantic landmarks (`header`, `main`, `section`, `footer`), visible focus rings, `prefers-reduced-motion` support, ESLint, and Node built-in unit tests.

## Tech Stack

- **Frontend:** React 19, JavaScript (ES6+), CSS3 Design Tokens, Motion (`motion/react`), Lucide Icons
- **Tooling & Quality:** Vite 5, ESLint (`eslint-plugin-react`), Node Test Runner (`node:test`)

## Project Structure

```text
├── docs/
│   └── preview.png               # Portfolio screenshot for README
├── src/
│   ├── components/
│   │   ├── Navigation.jsx        # Sticky scroll-spy navbar & mobile drawer
│   │   └── ui/
│   │       ├── GlowCircle.jsx    # Ambient hero glow backdrop
│   │       ├── ScrollProgress.jsx# Top scroll reading progress bar
│   │       └── SocialIcons.jsx   # Inline accessible GitHub/LinkedIn SVGs
│   ├── data/
│   │   └── portfolioData.js      # Centralized verified portfolio content
│   ├── sections/                 # Hero, About, TechnicalExpertise, Projects, Experience, Principles, Contact
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── tests/
│   └── portfolioData.test.mjs    # Automated content & placeholder integrity tests
├── index.html
├── package.json
└── vite.config.js
```

## Getting Started

```bash
# Install dependencies
npm install

# Start local dev server
npm run dev

# Run data integrity tests
npm test

# Run ESLint
npm run lint

# Build production bundle
npm run build
```

## Deploying Live

Because `vite.config.js` sets `base: './'`, the built `dist/` folder deploys cleanly to **Vercel**, **Netlify**, or **GitHub Pages** without path issues.
