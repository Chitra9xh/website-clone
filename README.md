# Shopify Editions Fall 2026 — Recreation

A greenfield frontend recreation of the Shopify Editions Fall ’26 experience.

- **Reference:** https://www.shopify.com/editions/fall2026
- **Stack:** React, Vite, JavaScript, vanilla CSS
- **Phase:** 02 — Global navigation and header

Phase 01 established the application shell, architecture, design tokens, responsive CSS baseline, asset placeholders, and project documentation. Phase 02 replaces the shell header with responsive global navigation while keeping the existing foundation intact. Page content sections remain out of scope until their scheduled phases.

## Requirements

- Node.js `>=20.19.0` (Node 22 LTS recommended)
- npm 10 or newer
- Git

Use the repository's `.nvmrc` with a Node version manager where available.

## Setup

```bash
npm install
```

## Development

```bash
npm run dev
```

Vite serves the application at `http://127.0.0.1:5173`.

## Production build

```bash
npm run build
```

## Preview the production build

```bash
npm run preview
```

The preview server is available at `http://127.0.0.1:4173`.

## Project structure

```text
.
├── docs/
│   ├── DESIGN-SYSTEM.md
│   └── IMPLEMENTATION.md
├── public/
│   ├── assets/
│   │   ├── images/
│   │   ├── videos/
│   │   └── fonts/
│   └── favicon.svg
├── src/
│   ├── assets/
│   │   ├── images/
│   │   ├── videos/
│   │   └── fonts/
│   ├── components/
│   │   ├── layout/
│   │   └── ui/
│   ├── data/
│   ├── hooks/
│   ├── sections/
│   │   ├── agentic/
│   │   ├── sidekick/
│   │   ├── online/
│   │   ├── merchandising/
│   │   ├── retail/
│   │   ├── payments/
│   │   ├── operations/
│   │   ├── shop/
│   │   ├── marketing/
│   │   ├── fulfillment/
│   │   └── developer/
│   ├── styles/
│   ├── utils/
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
├── vite.config.js
└── LOGBOOK.md
```

## Engineering conventions

- Keep page content and repeatable content data out of presentational components.
- Prefer semantic HTML and native browser behavior.
- Use CSS custom properties from `src/styles/tokens.css` for shared design values.
- Build mobile-first; add breakpoints only when the layout requires them.
- Use responsive image dimensions and explicit aspect ratios when adding media.
- Respect `prefers-reduced-motion`.
- Avoid adding dependencies unless a clear requirement justifies them.
- Do not fabricate product claims, metrics, or source assets. Mark unavailable source material as a placeholder.
- Keep sections isolated under `src/sections/` and shared primitives under `src/components/`.

## Asset policy

Place imported source assets under `src/assets/` when they are part of the module graph. Use `public/assets/` for files that must retain a stable public URL. Use descriptive filenames and document source/licensing where applicable.

## Current status

Phase 02 adds the responsive global header and section navigation. The page's section content and corresponding anchor targets are not implemented yet. Reference geometry and browser behavior still require local visual comparison. See `docs/IMPLEMENTATION.md` for scope and verification status.