# Design System Foundation

## Status and source of truth

This implementation extends the existing Phase 01/02 design system with the Fall ’26 Exponential opening and Agentic editorial section. It is a practical visual recreation, not a claim that Shopify’s source CSS or exact font files have been extracted. Typography and geometry still require screenshot comparison.

Reference: https://www.shopify.com/editions/fall2026

## Existing tokens

Shared layout, spacing, radius, typography, motion, and container values remain in `src/styles/tokens.css`. They are reused by section markup and global navigation. The new sections use a scoped stylesheet, `src/styles/editions.css`, to avoid changing the global header or other future sections.

## Color

- Global navigation: existing neutral canvas and white surface, near-black text.
- Hero: near-black `#020519`, light text, violet/mint/coral highlights in the network graphic. The dark colors are scoped to `.hero`.
- Agentic: warm off-white `#f2f0ec` background, white feature cards, dark text, and restrained violet highlights.

## Typography

The existing system sans-serif stack remains in place; no external font dependency or download is added. The hero title and Agentic title use fluid `clamp()` scales, tightly tracked display typography, and compact line-height. Replace the fallback only after a reference font has been identified and can be used legally; store any licensed files under `src/assets/fonts/`.

## Layout

- Reuse the centered `.container` and fluid `--container-gutter`.
- Desktop hero: split title/copy composition, full-width SVG network, numbered category index, and three-column metric row.
- Mobile hero: single-column story, scalable/cropped SVG band, two-column category list, and stacked metrics.
- Agentic: two-column editorial grid with feature and wide card spans; single-column layout on narrow screens.

## Motion and accessibility

The network motion uses one CSS animation on one SVG circle. It is disabled by `prefers-reduced-motion`. The network is illustrative; categories and metrics have HTML text equivalents. Feature placeholder images have explicit dimensions, meaningful alt text, lazy loading, and decoding hints. Header and feature interactions use native links/buttons and retain visible focus styling from the existing foundation.

## Responsive ranges

- Small: up to 39.99rem
- Intermediate: 40rem to 63.99rem
- Large: 64rem and above

These are implementation breakpoints, not claims about Shopify's internal breakpoints.
