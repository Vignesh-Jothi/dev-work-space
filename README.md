# DevLab

[![Deploy to GitHub Pages](https://github.com/Vignesh-Jothi/dev-work-space/actions/workflows/deploy.yml/badge.svg)](https://github.com/Vignesh-Jothi/dev-work-space/actions/workflows/deploy.yml)
[![Live site](https://img.shields.io/badge/live-vignesh--jothi.github.io%2Fdev--work--space-2f4a8a)](https://vignesh-jothi.github.io/dev-work-space/)
[![GitSkins: how it works](https://www.gitskins.com/api/badge/diagram?repo=Vignesh-Jothi/dev-work-space)](https://www.gitskins.com/Vignesh-Jothi/dev-work-space)

A personal study bench for software development: notes, a math playground, DSA practice, an AGENTS.md writer and system-design basics, in one app.

**Live:** [vignesh-jothi.github.io/dev-work-space](https://vignesh-jothi.github.io/dev-work-space/)

## What's inside

Each tab has its own URL (`#learn`, `#playground`, `#dsa`, `#agents`, `#sysdesign`), so you can link to it and the browser's back button works.

| Tab | What it does |
| --- | --- |
| **learn.md** | Notes on habits to pick up and habits to put down, with search and tag filters |
| **playground.js** | A function grapher, a quadratic explorer that circles roots and the vertex, and number-theory tools (primes, GCD/LCM, base conversion) |
| **dsa practice** | Eight problems with hints and starter code in JavaScript, Python, Java, C++ and Go. JavaScript solutions run against tests in the browser |
| **agents.md** | Do's and don'ts for agent context files, plus a builder that previews your AGENTS.md as you type |
| **system-design.md** | Core patterns, a back-of-the-envelope capacity estimator, and further reading |

- Solved problems and your light/dark choice are saved in your browser's local storage. With no saved choice, the app follows your system theme.
- Drafts (your code, the AGENTS.md form) are kept while you switch tabs, but not across a page reload.

## How it works

The sidebar sets the URL hash, `DevLab.jsx` routes to a tab, and the theme and solved problems are saved in local storage.

<a href="https://www.gitskins.com/Vignesh-Jothi/dev-work-space">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://www.gitskins.com/api/repo-diagram/image?owner=Vignesh-Jothi&repo=dev-work-space&theme=dark" />
    <img src="https://www.gitskins.com/api/repo-diagram/image?owner=Vignesh-Jothi&repo=dev-work-space&theme=light" alt="Architecture diagram: a visitor picks a tab in the sidebar, which changes the URL hash; DevLab.jsx renders the Learn, Playground, DSA, Agents.md and System Design tabs; ThemeContext and the DSA tab save to local storage" width="100%" />
  </picture>
</a>

<sub>Diagram drawn from the code by [GitSkins](https://www.gitskins.com/Vignesh-Jothi/dev-work-space). Click it for the interactive version, where each box opens its file.</sub>

## Design

The app is designed like an engineer's computation pad: pale green paper, graphite text, red pencil for whatever needs attention, and blue ink for links and plotted lines. The 5mm grid appears only where you work: the graph, the code editor and the estimator results. Dark mode is neutral black.

Type is [Geist](https://vercel.com/font) for the interface and Geist Mono for code.

## Tech stack

- **React 18** and **Vite 5**
- **Tailwind CSS 3**, with colors as CSS variables in [`index.css`](index.css)
- **Lucide React** for icons
- **GitHub Actions** and **GitHub Pages** for deployment

## Getting started

```bash
npm install
npm run dev
```

Then open the URL Vite prints, under `/dev-work-space/`.

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the Vite dev server |
| `npm run build` | Build the static site to `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run deploy` | Build and publish `dist/` to the `gh-pages` branch from your machine |

## Project structure

```
dev-work-space/
├── .github/workflows/
│   └── deploy.yml       # Build on PRs, deploy to gh-pages on merge to master
├── components/
│   ├── LearnTab.jsx
│   ├── PlaygroundTab.jsx
│   ├── DsaTab.jsx
│   ├── AgentsTab.jsx
│   ├── SystemDesignTab.jsx
│   ├── Sidebar.jsx      # Tab rail, theme toggle, loading state
│   ├── Pill.jsx         # Shared pieces: filter chip, titles, ruled lists
│   ├── ThemeContext.jsx # Light/dark mode
│   └── utils.js         # Safe expression compiler for the grapher
├── public/              # favicon.svg, .nojekyll
├── DevLab.jsx           # App shell: tabs, URL hash routing, solved-problem state
├── main.jsx             # Entry point and local storage shim
├── index.css            # Color tokens, grid surface, focus styles
├── index.html
├── tailwind.config.js
└── vite.config.js       # base: /dev-work-space/
```

## Deployment

The site deploys automatically. Every push or merged pull request to `master` runs [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml), which builds the app and publishes `dist/` to the `gh-pages` branch. Pull requests into `master` get a build check without deploying. To redeploy by hand, run the workflow from the Actions tab.

A manual deploy from your machine still works:

```bash
npm run deploy
```
