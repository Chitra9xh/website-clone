# Shopify Editions Fall 2026 — Recreation

A React/Vite recreation of the Shopify Editions Fall ’26 Exponential overview and Agentic section.

- **Reference:** https://www.shopify.com/editions/fall2026
- **Stack:** React, Vite, JavaScript, Vanilla CSS
- **Delivery:** Combined Phase 03 (#5), Phase 04 (#6), and mobile navigation maintenance (#7)
- **Patch baseline:** `5085fe5a93d402202162e90e44b48d5871479e80`

## Requirements

- Node.js `>=20.19.0` (Node 22 LTS recommended)
- npm 10 or newer
- Git

## Setup and run

```bash
npm install
npm run dev
```

## Production build and preview

```bash
npm run build
npm run preview
```

## Implemented sections

- `src/sections/Hero/Hero.jsx` — Exponential hero, network visualization, categories, and metrics.
- `src/sections/agentic/AgenticSection.jsx` — 16 Agentic feature cards.
- `src/data/hero.js` and `src/data/agentic.js` — replaceable page content.
- `src/styles/editions.css` — section-specific styles; global navigation styles remain separate.

Agentic placeholder art is stored in `public/assets/images/agentic-*.svg`. These local 960×600 SVG illustrations are deliberately marked as placeholders. Replace them with licensed reference screenshots when available.

## Issues in this delivery

- #5 Hero and Exponential overview
- #6 Agentic section and 16 feature updates
- #7 Mobile navigation body-scroll lock correction

Read `docs/IMPLEMENTATION.md` and `docs/DESIGN-SYSTEM.md` for architecture, interaction details, content sources, limitations, and manual verification requirements. The build and browser checks are not claimed as passed; the current delivery environment could not install dependencies.
