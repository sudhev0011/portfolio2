# Sudhev Suresh — Portfolio (React + TypeScript + Vite)

A React + TypeScript implementation of the Lento portfolio design populated with Sudhev Suresh's resume.

## Quick Start

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Project Structure

- `src/data/portfolio.ts` — All profile details, projects, tech stack layers, strengths, experience, FAQs, and legal copy.
- `src/styles/tokens.css` & `src/styles/global.css` — Color tokens, typography (`General Sans` + `JetBrains Mono`), and responsive layout rules.
- `src/components/` — Reusable UI components (`Navbar`, `Footer`, `ProjectCard`, `SectionHead`, `FaqSection`, `Button`, `Pill`, `StackIcons`).
- `src/pages/` — Route pages (`/`, `/work`, `/work/:slug`, `/about`, `/contact`, `/legal/:slug`, and 404).
- `public/images/` — Local project cover mockups.
