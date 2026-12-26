# React Developer Portfolio

A modern, dark-themed developer portfolio built with **React 19**, **Vite**, **Motion**, and **Lucide Icons**. Designed to showcase frontend architecture, case-study projects, and clean engineering practices for recruiters and hiring teams.

## Highlights

- **Data-Driven Architecture:** All personal details, skills, projects, experience, and principles live in `src/data/portfolioData.js` for fast customization.
- **Interactive Project Showcase:** Category filtering (`All`, `Frontend`, `Full Stack`) with expandable architecture & engineering-decision drawers.
- **Modern UI & Accessibility:** Sticky glassmorphic navbar with active scroll-spy, responsive mobile drawer, one-click copy-email feedback, semantic HTML landmarks, and `prefers-reduced-motion` support.

## Tech Stack

- **Framework:** React 19
- **Build Tool:** Vite 5
- **Animations:** Motion (`motion/react`)
- **Icons:** Lucide React (`lucide-react`) + custom SVG social marks
- **Linting:** ESLint (`eslint-plugin-react`)

## Getting Started

```bash
# Install dependencies
npm install

# Start local development server
npm run dev

# Build for production
npm run build

# Run linter
npm run lint
```

## Customization

Edit `src/data/portfolioData.js` to update:
- Your name, role, bio, email, and GitHub / LinkedIn URLs (`PROFILE`)
- Technical skills (`TECH_GROUPS`)
- Featured projects and case studies (`PROJECTS`)
- Experience timeline (`EXPERIENCE`)
