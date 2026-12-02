# Implementation Notes

## Phase 01 scope

Included:
- React application entry point and minimal app shell.
- Vite configuration.
- JavaScript ES modules.
- Vanilla CSS reset, tokens, global styles, and responsive utilities.
- Reusable layout and UI component starting points.
- Future section directory placeholders.
- Data, hooks, and utility directories.
- Asset placeholders and project documentation.

Excluded:
- Shopify page sections and page-specific content.
- Navigation behavior beyond the shell placeholder.
- Complex animation.
- API or backend integration.
- Real product data, statistics, or media assets.

## Architecture

`src/main.jsx` mounts the React tree and imports global styles. `src/App.jsx` composes the application shell. Shared layout components live in `src/components/layout`; small reusable primitives live in `src/components/ui`. Future page sections are isolated under `src/sections`, grouped by the reference's content categories. Replaceable content belongs in `src/data`; reusable browser logic belongs in `src/hooks`; pure helpers belong in `src/utils`.

## Component conventions

- Components use PascalCase filenames and named exports.
- Keep components small and focused.
- Prefer props for variable content.
- Avoid storing static content directly in deeply nested markup; move it into data modules when sections are introduced.
- Use semantic landmarks (`header`, `main`, `footer`, `nav`) and native controls.
- Add keyboard behavior and visible focus states to interactive controls.

## Asset conventions

- Use descriptive, lowercase, hyphen-separated names.
- Prefer modern image formats when source quality and browser support permit.
- Supply intrinsic dimensions or `aspect-ratio` to reduce layout shift.
- Use `loading="lazy"` for below-the-fold images; do not lazy-load the primary above-the-fold visual.
- Video should not autoplay with sound; use poster imagery and defer loading where practical.
- Record provenance and licensing for downloaded assets.

## Verification

Run `npm install`, `npm run dev`, and `npm run build` locally after applying the patch. Check narrow mobile, tablet, laptop, and wide desktop widths. Compare screenshots against the reference and test keyboard navigation, reduced motion, and current Chrome, Firefox, Safari, and Edge. No runtime or browser test is claimed by this foundation patch.

## Phase 02 — Global navigation and header

Implemented:
- Replaced the Phase 01 shell header with the reusable `Header` component.
- Added the Shopify / Editions identity row, search disclosure, start-for-free destination, and the 11 reference section links.
- Centralized navigation labels, hash destinations, and external header URLs in `src/data/site.js`.
- Added a responsive mobile/tablet navigation disclosure with Escape handling, initial focus, focus restoration on Escape, and body-scroll locking while open.
- Added a compact section search that matches a navigation label and navigates to its corresponding section hash.
- Kept the existing `SiteShell`, app entry point, design tokens, container primitive, page content, and footer architecture.

Reference observations:
- The reference exposes the section order Agentic, Sidekick, Online, Merchandising, Retail, Payments, Operations, Shop, Marketing, Fulfillment, and Developer.
- The page's accessible content exposes Shopify.com, Editions / Fall ’26, Search, and Start for free as header-level destinations/actions.
- Start for free resolves to Shopify's admin signup destination.
- Section links are represented as in-page navigation; the recreated destinations use stable lowercase section IDs.

Implementation limits:
- The uploaded Phase 01 archive contains no Phase 02 / Phase 03 section markup, so the section hash destinations will resolve when the corresponding page sections are implemented. Do not add fabricated content sections to this phase.
- The reference's exact pixel geometry, logo asset, typography files, sticky behavior, and animation behavior could not be conclusively measured from the text-only reference inspection. Current values are responsive implementation values, not claimed pixel-perfect measurements.
- The Shopify wordmark is rendered as styled text until a verified, licensed logo asset is added.
- The search disclosure intentionally matches only the available navigation section labels; it is not a site-wide content search.

Verification for this phase:
- Source-level checks and patch whitespace checks are run against the uploaded archive.
- A successful build, live responsive inspection, keyboard browser test, and cross-browser test must be confirmed in the user's local environment before claiming them complete.
