# DevLab

[![Deploy to GitHub Pages](https://github.com/Vignesh-Jothi/dev-work-space/actions/workflows/deploy.yml/badge.svg)](https://github.com/Vignesh-Jothi/dev-work-space/actions/workflows/deploy.yml)
[![Live site](https://img.shields.io/badge/live-vignesh--jothi.github.io%2Fdev--work--space-2f4a8a)](https://vignesh-jothi.github.io/dev-work-space/)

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

## Built by

<a href="https://github.com/Vignesh-Jothi">
  <img src="https://www.gitskins.com/api/section/hero?username=Vignesh-Jothi&theme=github-dark&style=aura" alt="Vignesh Jothi's GitHub profile" width="100%" />
</a>

<a href="https://github.com/Vignesh-Jothi">
  <img src="https://www.gitskins.com/api/section/stats?username=Vignesh-Jothi&theme=github-dark&style=aura" alt="GitHub stats for Vignesh-Jothi: stars, contributions, repos and followers" width="100%" />
</a>

<a href="https://github.com/Vignesh-Jothi">
  <img src="https://www.gitskins.com/api/section/stack?username=Vignesh-Jothi&theme=github-dark&style=aura" alt="Languages used across Vignesh-Jothi's repositories" width="100%" />
</a>

<sub>Profile cards by [GitSkins](https://www.gitskins.com). They're live images that update as the GitHub activity changes.</sub>
