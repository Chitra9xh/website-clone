# Implementation Notes

## Foundation and architecture

Phase 01 established the React/Vite application, JavaScript modules, Vanilla CSS reset/tokens/global styles, responsive utilities, shared `Container`, asset placeholders, and documentation. `src/main.jsx` mounts the app and imports the stylesheet entry point; `src/App.jsx` composes the shell and page sections. Page content lives under `src/sections`, replaceable copy/media/metrics live under `src/data`, shared layout components live under `src/components/layout`, and primitives live under `src/components/ui`.

## Phase 02 — Global navigation

The existing Header remains the site-wide navigation. It retains the Shopify / Editions identity row, section navigation for all 11 categories, mobile/tablet disclosure, section-label search, Escape handling, and focus behavior.

### Mobile navigation scroll lock — Issue #7

When the mobile/tablet menu opens, an effect captures the current `window.scrollY` and the original inline styles of `body` and `html`. It fixes the body at the captured offset, sets its width to 100%, compensates for a removed desktop scrollbar when present, and disables document overflow. Effect cleanup restores every captured inline style and returns the window to the captured scroll position. Cleanup runs on menu close, Escape, section navigation, desktop breakpoint crossing, and component unmount. A `matchMedia('(min-width: 64rem)')` listener closes the responsive disclosure when the desktop layout is entered; the legacy `addListener` fallback is retained for older Safari versions.

The mobile menu keeps native links. Opening it focuses the first section link; Escape closes it and returns focus to the menu button. When a mobile section link is selected, the code waits until the lock is removed, updates the fragment, scrolls to the destination, and moves focus to the target. If a future category target does not exist yet, focus returns to the menu trigger. There is no focus trap because this is a navigation disclosure, not a modal dialog. Search does not lock body scrolling.

The fixed-body technique is intended to address iOS Safari behavior that is not reliably handled by `overflow: hidden` alone. It still requires real-device verification across supported iOS releases.

## Phase 03 — Hero and Exponential overview (Issue #5)

`src/sections/Hero/Hero.jsx` renders the opening composition: Editions/Fall '26 identification, Exponential label, oversized page title, supporting copy, update message, CTAs, inline SVG connected-network graphic, numbered navigation to the 11 categories, and three metrics. Replaceable strings, category labels, links, and metrics live in `src/data/hero.js`.

## Phase 04 — Agentic section (Issue #6)

`src/sections/agentic/AgenticSection.jsx` renders the `#agentic` anchor and 16 feature updates in reference order. Titles, concise descriptions, card categories/layout variants, image paths, alt text, and resource links are centralized in `src/data/agentic.js`. Local SVGs are explicitly placeholders, not original Shopify screenshots.

## Phase 05 — Sidekick and Online editorial sections

`src/sections/sidekick/SidekickSection.jsx` and `src/sections/online/OnlineSection.jsx` retain their editorial layouts and centralized content. Existing media references, captions, and resource links are preserved.

## Phase 06 — 3D spatial environment (Issue #14)

Implemented on branch `3d-ui-only`, based on `a52e756685c6597b9274e45b050272430f22c2ce`.

### Changed files
- `src/App.jsx`: wraps the existing main content in the spatial presentation stage.
- `src/components/layout/SpatialStage.jsx` (new): reusable stage and decorative inline SVG geometry; SVG is aria-hidden.
- `src/styles/spatial.css` (new): CSS perspective, rotated presentation plane, edge/rim depth, ambient wireframe, floor glow, dark persistent header treatment, and responsive/reduced-motion fallback.
- `src/styles/global.css`: sets the global canvas to near-black while retaining existing layout/navigation rules.
- `docs/IMPLEMENTATION.md`: records scope and verification status.

### Technical decisions
- CSS 3D transforms and SVG only; no new dependencies or WebGL.
- Existing Hero, Agentic, Sidekick, Online components, copy, data, media paths, and links remain unchanged.
- The page content remains semantic HTML; decorative SVG geometry is hidden from assistive technology.
- Desktop stage uses a shallow `rotateX(2.1deg) rotateY(-.65deg)` inside an 1800px perspective context to avoid extreme distortion over a long scrolling document.
- At tablet/mobile widths the stage transform is removed to prioritize readable content and prevent transform-driven horizontal overflow.
- Reduced-motion users receive an untransformed stage; global reduced-motion rules continue to suppress animation.

### Verification
- Repository and branch baseline were inspected through GitHub API. Branch head matched the expected SHA before implementation.
- Production build: **not executed in this environment**; do not treat as passed.
- Browser screenshot capture, responsive viewport checks, accessibility audit, and performance profiling: **not executed**.
- Manual follow-up: run `npm ci && npm run build`; inspect at 320, 390, 768, 1024, 1440, and 1920 CSS px; verify anchor scrolling with sticky header, menu disclosure, no horizontal overflow, and reduced-motion behavior.

## Content sources

- Main reference: https://www.shopify.com/editions/fall2026
- Merchant notes: https://www.shopify.com/news/fall-26-edition-merchant
- Developer notes: https://www.shopify.com/news/fall-26-edition-developer

Product media placeholders are not represented as original Shopify product screenshots. No new product claims or sections were added.
