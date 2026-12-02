# Shopify Editions Fall 2026 — Recreation

A React/Vite recreation of the Shopify Editions Fall ’26 Exponential experience.

- **Reference:** https://www.shopify.com/editions/fall2026
- **Stack:** React, Vite, JavaScript, Vanilla CSS
- **Current phase baseline:** `5df647209b712545bc0dba0ddec1256e861c681e`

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
- `src/sections/online/OnlineSection.jsx` — Online storefront editorial showcase and 17 reference updates.
- `src/data/` — replaceable section content, resource URLs, and media provenance.
- `src/styles/editions.css` — existing hero/Agentic styles.
- `src/sections/sidekick/sidekick.css` — Sidekick-specific responsive composition.
- `src/sections/online/online.css` — Online-specific editorial composition.

Sidekick uses original Shopify CDN assets documented in `docs/PHASE-05-SIDEKICK.md`. Online uses original Shopify CDN assets exposed by the official Fall ’26 Editions page; asset provenance and fallback behavior are documented in `docs/PHASE-06-ONLINE.md`. No fabricated interface screenshots are represented as original media.

## Phase 05 — Sidekick (#9)

The Sidekick section is inserted after Agentic and exposes `#sidekick`. Its composition distinguishes the lead feature, two image-led spotlights, and a text-led update index.

See `docs/PHASE-05-SIDEKICK.md` for the previous phase's content sources, asset provenance, and verification record.

## Phase 06 — Online (#10)

The Online section is inserted after Sidekick and exposes `#online`. It follows the live reference's hierarchy: a store-canvas lead, storefront-agent feature with the official conversion metric, a compact sign-in/identity update sequence, and a rollouts-led feature group followed by text-led updates. It does not reuse Sidekick's card layout.

See `docs/PHASE-06-ONLINE.md` for content verification, asset provenance, patch instructions, and the outstanding screenshot/browser verification matrix. Build and visual/browser tests are not claimed as passed unless executed locally.
