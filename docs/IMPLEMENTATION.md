# Implementation Notes

## Foundation and architecture

Phase 01 established the React/Vite application, JavaScript modules, Vanilla CSS reset/tokens/global styles, responsive utilities, shared `Container`, asset placeholders, and documentation. `src/main.jsx` mounts the app and imports the stylesheet entry point; `src/App.jsx` composes the shell and page sections. Page content lives under `src/sections`, replaceable copy/media/metrics live under `src/data`, shared layout components live under `src/components/layout`, and primitives live under `src/components/ui`.

## Phase 02 — Global navigation

The existing Header remains the site-wide navigation. It retains the Shopify / Editions identity row, section navigation for all 11 categories, mobile/tablet disclosure, section-label search, Escape handling, and focus behavior.

### Mobile navigation scroll lock — Issue #7

When the mobile/tablet menu opens, an effect captures the current `window.scrollY` and the original inline styles of `body` and `html`. It fixes the body at the captured offset, sets its width to 100%, compensates for a removed desktop scrollbar when present, and disables document overflow. Effect cleanup restores every captured inline style and returns the window to the captured scroll position. Cleanup runs on menu close, Escape, section navigation, desktop breakpoint crossing, and component unmount. A `matchMedia('(min-width: 64rem)')` listener closes the responsive disclosure when the desktop layout is entered; the legacy `addListener` fallback is retained for older Safari versions.

The mobile menu keeps native links. Opening it focuses the first section link; Escape closes it and returns focus to the menu button. When a mobile section link is selected, the code waits until the lock is removed, updates the fragment, scrolls to the destination, and moves focus to the target. If a future category target does not exist yet, focus returns to the menu trigger. There is no focus trap because this is a navigation disclosure, not a modal dialog. Search does not lock body scrolling.

The fixed-body technique is intended to address iOS Safari behavior that is not reliably handled by `overflow: hidden` alone. It still requires real-device verification across supported iOS releases. The reference header's visual styles were not redesigned for this maintenance fix.

## Phase 03 — Hero and Exponential overview (Issue #5)

`src/sections/Hero/Hero.jsx` renders the opening composition: Editions/Fall '26 identification, Exponential label, oversized page title, supporting copy, update message, CTAs, inline SVG connected-network graphic, numbered navigation to the 11 categories, and three metrics. All replaceable strings, category labels, links, and metrics live in `src/data/hero.js`.

The source metrics are retained verbatim: 1B+ products in the catalog can get discovered across AI channels; 400M+ shoppers with Shop Pay accounts; and Shopify Payments prevents 12K+ high-risk payments each minute. The network SVG is an illustrative design element, not a live data graph or a proportional visualization. Its important labels and metrics are also available as HTML text.

## Phase 04 — Agentic section (Issue #6)

`src/sections/agentic/AgenticSection.jsx` renders the `#agentic` anchor and 16 feature updates in reference order. Titles, concise descriptions, card categories/layout variants, image paths, alt text, and resource links are centralized in `src/data/agentic.js`.

Each feature uses a named, local SVG placeholder at `public/assets/images/agentic-*.svg`. These are explicitly placeholder illustrations, not Shopify product screenshots. They provide intrinsic 960×600 dimensions and can be replaced with licensed captures without changing the component/data interface. Feature media is lazy-loaded, asynchronously decoded, and kept inside fixed aspect-ratio media containers. No random external image is hotlinked.

## Design, motion, and progressive enhancement

The hero uses a near-black `#020519` surface, scoped CSS radial gradients, one inline SVG network, and one restrained pulse animation. `prefers-reduced-motion` disables the pulse and related non-essential transitions. The Agentic section uses a warm light surface and a mixture of feature, wide, and standard card layouts. On narrow screens the layout reorganizes into a single-column sequence rather than scaling down the desktop grid. Existing global header styles remain unchanged; new section styles are isolated in `src/styles/editions.css`.

No animation framework, WebGL library, or additional runtime dependency is introduced. Content remains readable if CSS motion is disabled. The 11-category index is included, but only Agentic is implemented as a page section in this delivery; the remaining category anchors will be populated in later phases.

## Content sources

- Main reference: https://www.shopify.com/editions/fall2026
- Merchant notes: https://www.shopify.com/news/fall-26-edition-merchant
- Developer notes: https://www.shopify.com/news/fall-26-edition-developer

Agentic update titles/order and copy were checked against the live indexed reference and official Fall '26 release material. Descriptions are summaries, not new product guarantees. Only known, specific resource destinations are linked from cards; no generic help-center links are fabricated.

## Verification status

Source implementation: assembled against inspected `main` commit `5085fe5a93d402202162e90e44b48d5871479e80`. The baseline was inspected through GitHub's repository API; a shell clone was unavailable in this environment.

Production build: **not run successfully**. The environment did not have Vite installed, and `npm install` timed out because package downloads were unreachable. Run `npm ci` or `npm install` locally, then `npm run build`.

Responsive verification, browser testing, accessibility audit, visual comparison, and performance profiling: **not run**. The width matrix below is a required manual check, not a passed test. No cross-browser compatibility claim is made.

Recommended width matrix: 320, 375, 390, 430, 768, 1024, 1280, 1440, and 1920 CSS pixels. Check horizontal overflow, hero wrapping, SVG cropping/legibility, category navigation, metric stacking, Agentic card order and image sizing, focus visibility, reduced-motion behavior, Escape, menu lock/restore, navigation into Agentic, and desktop breakpoint transitions. Test Chrome, Firefox, Safari, Edge, Android Chrome, and iOS Safari on real devices where available. Record performance metrics only after measuring the production build.


## Phase 06 — 3D spatial environment (Issue #14)

Implemented on branch `3d-ui-only`, based on `a52e756685c6597b9274e45b050272430f22c2ce`.

### Changed files
- `src/App.jsx`: wraps the existing main content in the spatial presentation stage.
- `src/components/layout/SpatialStage.jsx` (new): reusable stage and decorative inline SVG geometry; SVG is aria-hidden.
- `src/styles/spatial.css` (new): CSS perspective, rotated presentation plane, edge/rim depth, ambient wireframe, floor glow, dark persistent header treatment, and responsive/reduced-motion fallback.
- `src/styles/global.css`: sets the global canvas to near-black while retaining the existing global layout and navigation rules.
- `docs/IMPLEMENTATION.md`: records scope and verification status.

### Technical decisions
- CSS 3D transforms and SVG only; no new dependencies or WebGL.
- Existing Hero, Agentic, Sidekick, Online components, copy, data, media paths, and links remain unchanged.
- Page content remains semantic HTML; decorative SVG geometry is hidden from assistive technology.
- Desktop stage uses a shallow `rotateX(2.1deg) rotateY(-.65deg)` inside an 1800px perspective context to avoid extreme distortion over a long scrolling document.
- At tablet/mobile widths the stage transform is removed to prioritize readable content and prevent transform-driven horizontal overflow.
- Reduced-motion users receive an untransformed stage; existing reduced-motion rules continue to suppress animation.

### Verification
- Repository and branch baseline were inspected through GitHub API. Branch head matched the expected SHA before implementation.
- Production build: **not executed**; not claimed as passed.
- Browser screenshot capture, responsive viewport checks, accessibility audit, and performance profiling: **not executed**.
- Manual follow-up: run `npm ci && npm run build`; inspect at 320, 390, 768, 1024, 1440, and 1920 CSS px; verify anchor scrolling with sticky header, menu disclosure, no horizontal overflow, and reduced-motion behavior.


## Phase 07 — Spatial depth refinement (Issue #16)

Continued the existing 3D environment on `3d-ui-only`, starting from the previously merged Phase 06 implementation.

### Visual changes
- Strengthened the stage's shallow perspective and separation from the environment using a deeper shadow, refined rim thickness, and a small positive Z offset.
- Added a receding perspective grid, distant framing planes, an atmospheric backplane, and a low-contrast foreground floor edge to establish background, middle-ground, and foreground layers.
- Expanded the SVG wireframe into a connected geometry field with linked nodes, small luminous points, and restrained technical panel linework.
- Used separate opacity, blur, scale, and depth treatments so the environmental geometry sits behind the central plane rather than competing with its content.
- Kept tablet/mobile perspective conservative and removed depth transforms where they could interfere with readability; reduced-motion mode removes the stage/environment transforms.

### Scope and verification
- No new sections, page copy, functionality, or dependencies were added.
- Existing section components and their content were not changed.
- The reference video was not present as an accessible attachment in this task context, so exact frame-by-frame matching cannot be claimed. The refinement follows the existing dark technical environment rather than replacing it with a generic 3D template.
- Build and browser rendering checks have not been run in this environment. Verify `npm ci && npm run build`, then inspect the stage at desktop, tablet, and mobile widths before merging.


## GitHub Pages hosting

### Deployment setup
- The Pages build is handled by `.github/workflows/deploy-pages.yml` on pushes to `3d-ui-only` and by manual workflow dispatch.
- GitHub Actions builds the Vite app with `GITHUB_PAGES=true`, producing repository-base-aware output at `/website-clone/`; local development and preview continue to use `/`.
- Public Agentic SVGs use `import.meta.env.BASE_URL` so their URLs include the repository path when deployed.
- The workflow uploads `dist/` as a Pages artifact and deploys it with the official GitHub Pages Actions.

### One-time repository setting
In GitHub, open **Settings → Pages → Build and deployment** and set **Source** to **GitHub Actions**. A branch-based Pages source will not run this workflow. Ensure Actions are allowed for the repository.

### Deployment verification
The workflow must complete both the build and deploy jobs successfully before the Pages URL is considered live. Expected project URL: `https://chitra9xh.github.io/website-clone/`. A successful workflow run is still followed by a browser check of the homepage, CSS, SVG assets, and deep links. The repository Pages source setting and live deployment cannot be changed/confirmed from the file-editing integration alone.


## Phase 08 — Section-integrated spatial color transitions (Issue #18)

### Existing section integration
- Kept the existing Hero, Agentic, Sidekick, and Online sections inside the same central `.spatial-stage__plane`; no new sections or content were introduced.
- Added spatial tone metadata to those existing section roots so the stage can follow the section crossing the center viewing band.
- The stage's perspective transforms remain fixed while its ambient color, rim, plane edge, and environmental wireframe shift with the active section.
- Electric blue is used for the Exponential/Hero and Agentic surfaces, purple for Sidekick, and magenta/pink for Online.
- Merchandising, Retail, and Payments remain unimplemented placeholders in this repository and were intentionally not added or styled as rendered sections.

### Motion and responsive behavior
- Section activation uses a narrow IntersectionObserver viewing band rather than scroll-driven per-frame animation.
- Color interpolation is handled through a registered CSS color custom property; reduced-motion disables the transition.
- Existing tablet/mobile stage transforms remain conservative; environmental glow and geometry are reduced at smaller widths.
- Section backgrounds receive subtle matching color washes at their joins to soften transitions without changing their content or layout.

### Verification
- GitHub Actions production build and Pages deployment are triggered by the latest branch push; final run result is pending.
- Browser visual inspection at desktop, tablet, and mobile widths remains required.
- The reference video was not available as an inspectable attachment in this task context; the changes are based on the supplied color direction and current project structure, not a claimed frame-accurate comparison.
