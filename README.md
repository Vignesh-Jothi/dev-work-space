# DevLab

A personal frontend workspace for learning, practicing, and experimenting in one place.

## Overview

DevLab is a React + Vite app that brings together a few tools I use daily while studying software development:

- **learn.md** — Curated notes on what to pick up and what to put down.
- **playground.js** — An interactive sandbox for functions and numbers.
- **dsa practice** — Practice problems in JavaScript with local progress tracking.
- **agents.md** — Write and preview context files for AI coding agents.
- **system-design.md** — Core patterns, a capacity estimator, and curated resources.

Progress and theme preference are saved automatically via local storage.

## Tech Stack

- **React 18** + **Vite**
- **Tailwind CSS** for styling
- **Lucide React** for icons
- **GitHub Pages** for deployment

## Getting Started

Install dependencies:

```bash
npm install
```

Start the dev server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

## Scripts

- `npm run dev` — Start Vite dev server
- `npm run build` — Build static site to `dist/`
- `npm run preview` — Preview the production build locally
- `npm run deploy` — Deploy `dist/` to GitHub Pages

## Project Structure

```
dev-work-space/
├── components/        # Shared UI components and tab views
├── DevLab.jsx       # Main app layout, routing, and theme state
├── main.jsx         # App entry point
├── index.html       # HTML shell
├── index.css        # Global styles
├── tailwind.config.js
├── postcss.config.js
└── vite.config.js
```

## Deployment

The site deploys automatically. Every push or merged pull request to `master` runs [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml), which builds the app and publishes `dist/` to the `gh-pages` branch. Pull requests into `master` get a build check without deploying. To redeploy by hand, run the workflow from the Actions tab.

A manual deploy from your machine still works:

```bash
npm run deploy
```

Live site: [https://vignesh-jothi.github.io/dev-work-space/](https://vignesh-jothi.github.io/dev-work-space/)
