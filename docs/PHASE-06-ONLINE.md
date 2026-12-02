# Phase 06 — Online

## Scope and live reference inspection

- Reference: https://www.shopify.com/editions/fall2026#online
- Issue: #10 — Recreate Online Section and Storefront Experience
- Required branch: `issues-9-10-11-editorial-sections`
- Verified base commit: `5df647209b712545bc0dba0ddec1256e861c681e` (merged Sidekick PR #12)
- Commit message requested: `feat(online): recreate Fall 26 Online section`
- Commit body: `Closes #10`

The current live Shopify Editions page was inspected at the Online section. The reference hierarchy is not a single repeated grid:

1. `Your whole store edited in one view` — lead store-canvas feature.
2. `A smarter storefront agent` — storefront chat feature, including the metric “Customers signed-in with Shop convert up to 1.5x higher in Shopify Inbox chats”.
3. Four text-led store management / Shop sign-in updates.
4. `Clearer rollouts setup` — a distinct image-led rollout feature.
5. Ten further text-led updates about channels, discounts, catalogs, SimGym, search, languages, translations, B2B search, vendor CSV data, and cross-device carts.

The exact live labels and ordering are reflected in `src/data/online.js`. The 17 entries are counted as the two lead features, four customer identity/store management updates, the rollout lead, and ten follow-on updates. Product statements and metrics are transcribed/paraphrased from the official page; no additional claims are introduced.

## Content order verified against the live page

1. Your whole store edited in one view
2. A smarter storefront agent
3. Manage your themes, update your domain, and launch your store from the redesigned online store page.
4. Businesses not on Shopify can add Shop sign-in to any store.
5. Connect Shop sign-in to your lead capture form using Shopify Forms or Klaviyo.
6. Coming soon, request additional information from customers after they first sign in.
7. Clearer rollouts setup
8. Launch scheduled changes or A/B tests for elements of your store across headless builds, Shopify POS, Google Shopping, and the Shop app.
9. Roll out discounts for launches, events, or A/B tests alongside coordinated changes to your theme and checkout.
10. Schedule changes to prices and product publishing as catalogs.
11. Set a shopping goal for your next SimGym simulation.
12. Shoppers searching on your store get better suggestions while they’re typing.
13. Launch your online store in Arabic, Hebrew, or Urdu.
14. Every edit to your store stays current across translated versions with Shopify Translate & Adapt.
15. Show B2B customers search results with only products from their catalog at the price they’ve negotiated using the Algolia app.
16. See vendor details in every row of your CSV exports of B2B catalogs.
17. Browsers with Shop accounts get their carts synced from your store across devices and visits.

## Architecture

- `src/sections/online/OnlineSection.jsx` — semantic markup and feature composition.
- `src/data/online.js` — headings, descriptions, official product links, metric, media paths, alt text, intrinsic dimensions, aspect ratios, and provenance.
- `src/sections/online/online.css` — Online-only editorial layout and responsive behavior.
- `src/App.jsx` — mounts Online immediately after Sidekick; existing sections and shared navigation are preserved.
- `README.md` — documents the new section and the verified patch baseline.

The design intentionally uses a split lead feature, an image-led storefront agent with a standalone metric, a two-column identity group, a contrasting rollout feature, and a text-led two-column update index. On mobile the editorial groups collapse to a readable single column. It does not copy the Sidekick card layout.

## Asset provenance

The reference page exposes these original Shopify CDN images:

| Usage | Official source | Treatment |
|---|---|---|
| Online store canvas | `https://cdn.shopify.com/b/shopify-brochure2-assets/414323aca349ca0f308872671271c00d.png?width=320` | Reference image link 70. The page exposes a 320px rendition; implementation requests a wider CDN rendition and preserves a 16:9 frame. |
| Smarter storefront agent | `https://cdn.shopify.com/b/shopify-brochure2-assets/b12149cd000eea9546d0443077ea614b.png?width=320` | Reference image link 73; direct image URL surfaced by the page. Implementation requests a wider rendition and preserves a 16:9 frame. |
| Clearer rollouts setup | `https://cdn.shopify.com/s/files/1/0762/1885/9705/files/U195_-_rollouts.png?v=1792690626&width=320` | Reference image link 82; direct Shopify file CDN URL surfaced by the page. Implementation requests a wider rendition and preserves a 16:9 frame. |

The images are linked from the official Shopify Editions page. The CSS/markup shows a visibly labelled `REFERENCE MEDIA UNAVAILABLE` fallback if a CDN image fails. The URLs and dimensions are centralized in `src/data/online.js`. No screenshot is fabricated or presented as official artwork.

## Install and run

```bash
npm install
npm run dev
```

Open `http://localhost:5173/#online`.

Production build:

```bash
npm run build
npm run preview
```

## Patch application

This phase patch is based on the actual merged Sidekick commit, not the earlier Phase 04 baseline. Verify first:

```bash
git status --short
git rev-parse HEAD
```

Expected HEAD: `5df647209b712545bc0dba0ddec1256e861c681e`.

Apply:

```bash
git apply --check phase-06-online.patch
git apply phase-06-online.patch
```

Create/use the requested shared phase branch and commit:

```bash
git switch -c issues-9-10-11-editorial-sections
git add README.md src/App.jsx src/data/online.js src/sections/online/OnlineSection.jsx src/sections/online/online.css docs/PHASE-06-ONLINE.md
git commit -m "feat(online): recreate Fall 26 Online section" -m "Closes #10"
```

If the branch already exists locally from Phase 05, switch to it instead of creating it again. Do not stage `local/logbook.md`. This patch does not create a GitHub issue or invent a new issue number.

## Verification status

This delivery environment inspected the live reference and remote repository files but did not have the user's local checkout or a browser runtime connected to the project. Consequently, the following are deliberately reported separately:

- **Source implementation:** complete patch content prepared against verified merged Sidekick baseline.
- **Patch validation:** not executed against the user's local checkout; run `git apply --check`.
- **Production build:** not executed; run `npm run build`.
- **Visual comparison:** official live reference structure and copy inspected; no local screenshot comparison captured.
- **Responsive verification:** CSS breakpoints authored, but the full viewport matrix has not been executed.
- **Accessibility:** semantic section/headings, native links, image alt text, explicit dimensions, lazy loading, and reduced-motion consideration included; keyboard/screen-reader testing pending.
- **Browser testing:** Chrome, Firefox, Safari, Edge, Android, and iOS not executed.
- **Performance:** below-fold media lazy-loaded and intrinsic dimensions declared; no Lighthouse or Web Vitals run.

## Required visual verification matrix

Capture the live reference and local `/#online` at the same browser zoom and height, at these widths:

`320, 375, 390, 430, 768, 1024, 1280, 1440, 1920` CSS pixels.

Compare:
- Online heading scale, line breaks, and whitespace.
- Lead split proportions and image crop.
- Storefront feature image scale and metric placement.
- Four identity update rows and their hierarchy.
- Rollouts image/copy balance and ordering.
- Ten follow-on update rows, line lengths, dividers, and spacing.
- Mobile ordering and absence of horizontal overflow at 320px.
- Anchor offset beneath the fixed/sticky navigation.
- CDN image fallback and reduced-motion behavior.

Suggested local Playwright capture loop (Playwright is not added as a dependency):

```js
const widths = [320, 375, 390, 430, 768, 1024, 1280, 1440, 1920];
for (const width of widths) {
  await page.setViewportSize({ width, height: 1000 });
  await page.goto('http://localhost:5173/#online');
  await page.screenshot({ path: `screenshots/online-${width}.png`, fullPage: true });
}
```

## Unresolved

- Pixel-level layout and typography calibration requires paired local/reference screenshots.
- The Shopify CDN variants with `width=1600` should be checked in the local browser; the original page's 320px image URLs are recorded above as provenance.
- The resource URLs are official Shopify destinations, but some help/documentation slugs may redirect as Shopify updates its help center.
- No Merchandising work is included in this phase.
