# Shopify Editions Fall 2026 — Recreation

A React/Vite recreation of the Shopify Editions Fall ’26 Exponential experience.

- **Reference:** https://www.shopify.com/editions/fall2026
- **Stack:** React, Vite, JavaScript, Vanilla CSS
- **Patch baseline for Phase 05:** `42a67a88d0f93e24d79dad42a8fb3442aade21d0`

## Requirements and setup

- Node.js `>=20.19.0` (Node 22 LTS recommended)
- npm 10 or newer

```bash
npm install
npm run dev
```

Build and preview:

```bash
npm run build
npm run preview
```

## Implemented sections

- `src/sections/Hero/Hero.jsx` — Exponential hero and category overview.
- `src/sections/agentic/AgenticSection.jsx` — Agentic feature updates.
- `src/sections/sidekick/SidekickSection.jsx` — Sidekick editorial showcase and 12 reference updates.
- `src/data/` — replaceable section content and resource URLs.
- `src/styles/editions.css` — existing hero/Agentic styles.
- `src/sections/sidekick/sidekick.css` — Sidekick-specific responsive composition.

Sidekick uses three original Shopify CDN images linked from the official Fall ’26 reference. Their provenance and fallback behavior are documented in `docs/PHASE-05-SIDEKICK.md`. The section does not fabricate product UI screenshots.

## Phase 05 — Sidekick (#9)

The Sidekick section is inserted immediately after Agentic and exposes the `#sidekick` anchor. Its composition distinguishes the lead feature, two image-led spotlights, and nine text-led updates rather than rendering a repeated card grid.

See `docs/PHASE-05-SIDEKICK.md` for content sources, asset provenance, patch instructions, and the required visual/browser verification matrix. The implementation environment did not run the local Vite build or browser screenshots; those checks remain explicitly unverified.
