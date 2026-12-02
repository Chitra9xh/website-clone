# Phase 05 — Sidekick

## Scope and reference inspection

Reference: https://www.shopify.com/editions/fall2026#sidekick  
Official merchant release: https://www.shopify.com/news/fall-26-edition-merchant  
Issue: #9  
Patch baseline: `42a67a88d0f93e24d79dad42a8fb3442aade21d0`

The live Editions page was inspected at the Sidekick anchor. The section heading is `Sidekick`. The lead heading is `More technical tasks with Sidekick`, followed by the SimGym recommendation feature, app/web-research guidance, and nine additional text-led updates. The copy and order in `src/data/sidekick.js` follow the live reference, not the earlier descriptive checklist wording.

## Architecture

- `src/sections/sidekick/SidekickSection.jsx`: semantic section markup and small presentational components.
- `src/data/sidekick.js`: all headings, descriptions, links, image paths, alt text, captions, and media provenance.
- `src/sections/sidekick/sidekick.css`: section-scoped editorial layout and responsive behavior.
- `src/App.jsx`: mounts Sidekick after Agentic. Existing Hero, Agentic, SiteShell, and global navigation are not rewritten.

The composition uses one lead split layout, two media-led spotlight panels, then a text-led two-column update index that becomes a single column on mobile. It intentionally avoids a generic uniform card grid.

## Asset provenance

The three image sources are direct image links exposed by the official Shopify Editions Fall ’26 page:

| Use | Shopify CDN source | Reference dimensions / treatment |
|---|---|---|
| Lead Sidekick visual | `https://cdn.shopify.com/b/shopify-brochure2-assets/585b51a8863b62149e408f4b23f67f64.png` | Displayed with a 16:9 frame; source page exposes a 320px rendition |
| SimGym recommendations | `https://cdn.shopify.com/s/files/1/0762/1885/9705/files/U51_Sidekick_Simgym.png?v=1793140469` | 16:9 frame |
| App and web guidance | `https://cdn.shopify.com/s/files/1/0762/1885/9705/files/U56_Sidekick_3P_apps.png?v=1792700172` | 16:9 frame |

These are official reference assets, not fabricated screenshots. The source image links were exposed as image links 50, 53, and 55 in the Sidekick section. If Shopify changes or blocks a CDN URL, the image element hides and a visibly labelled `REFERENCE MEDIA UNAVAILABLE` fallback appears. Replace URLs in `src/data/sidekick.js`; no component changes are required.

## Content verification notes

The exact 12 Sidekick entries in order are:
1. More technical tasks with Sidekick
2. Recommendations tested by Sidekick
3. Guidance from Sidekick on more of your store
4. Make a plan, approve once, and watch Sidekick apply multiple changes
5. Chat with Sidekick from a floating prompt surface across the redesigned admin
6. When you open the admin, your personalized recommendations
7. Ask Sidekick to create or edit draft orders
8. Upload or generate a design with Sidekick, preview it on a product, then publish the final product on your store as print-on-demand
9. Ask Sidekick a pricing question
10. Ask Sidekick why a payout came in lower
11. Build and optimize customizations in the checkout and accounts editor
12. Markdown files

Feature descriptions are concise paraphrases of the official Editions copy. Product claims and metrics have not been added. Resource links point to Shopify help, Shopify news, and Shopify developer documentation.

## Install and run

```bash
npm install
npm run dev
```

Open `http://localhost:5173/#sidekick`.

Production build:

```bash
npm run build
npm run preview
```

## Patch application

The user performs local Git operations. From the repository root, check the baseline first:

```bash
git status --short
git rev-parse HEAD
```

Expected baseline: `42a67a88d0f93e24d79dad42a8fb3442aade21d0`.

Apply the supplied patch:

```bash
git apply --check phase-05-sidekick.patch
git apply phase-05-sidekick.patch
```

Create the requested commit on `issues-9-10-11-editorial-sections`:

```bash
git switch -c issues-9-10-11-editorial-sections
git add README.md src/App.jsx src/data/sidekick.js src/sections/sidekick/SidekickSection.jsx src/sections/sidekick/sidekick.css docs/PHASE-05-SIDEKICK.md
git commit -m "feat(sidekick): recreate Fall 26 Sidekick section" -m "Closes #9"
```

Do not stage `local/logbook.md`.

## Verification status

No local Vite build, browser automation, or screenshot capture was executed in the remote inspection environment. Therefore:

- Source implementation: prepared in patch.
- Patch application: not executed against a local checkout.
- Production build: not run.
- Visual comparison: reference content and layout inspected; local screenshot comparison pending.
- Responsive verification: CSS authored for narrow/mobile/tablet/desktop; all nine specified viewport widths still require screenshot checks.
- Accessibility: semantic landmarks, headings, native links, image alt text, and reduced-motion-safe CSS included; keyboard/screen-reader testing pending.
- Browser testing: Chrome, Firefox, Safari, Edge, iOS, and Android not executed.
- Performance: lazy-loaded below-the-fold images and explicit image dimensions included; no Lighthouse measurement executed.

## Screenshot verification matrix

Capture both the live reference and local `/#sidekick` at:
`320, 375, 390, 430, 768, 1024, 1280, 1440, 1920` CSS pixels.

Compare:
- Heading scale, line breaks, and baseline alignment.
- Lead split proportions and media crop.
- Spotlight image proportions and panel spacing.
- Text-led update rhythm, dividers, and whitespace.
- Section start/end transitions and header anchor offset.
- Mobile order and overflow at 320px.
- CDN failure fallback and reduced-motion mode.

Suggested Playwright viewport loop (run after installing Playwright locally; no dependency is added by this patch):

```js
const widths = [320, 375, 390, 430, 768, 1024, 1280, 1440, 1920];
for (const width of widths) {
  await page.setViewportSize({ width, height: 1000 });
  await page.goto('http://localhost:5173/#sidekick');
  await page.screenshot({ path: `screenshots/sidekick-${width}.png`, fullPage: true });
}
```

## Unresolved

- Exact pixel-level match still needs side-by-side screenshot calibration.
- The image CDN sources should be checked in the user's browser/network environment.
- Real browser and assistive-technology testing remains pending.
