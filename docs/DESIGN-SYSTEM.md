# Design System Foundation

## Status and source of truth

This document records **provisional foundation tokens**, not a claim that every value has been sampled from the live Shopify reference. The reference establishes the visual direction; exact typography, color, spacing, and layout measurements must be validated against screenshots during visual implementation.

Reference: https://www.shopify.com/editions/fall2026

## Tokens

Tokens are centralized in `src/styles/tokens.css`. Components should consume these variables rather than introduce one-off values.

### Color

The current palette is intentionally restrained and provisional: warm off-white canvas, near-black text, muted neutral surfaces, and a single high-contrast accent placeholder. Replace values only after reference sampling.

### Typography

The system uses a system sans-serif stack as a zero-download fallback. No external font is bundled in this phase. If the reference font is identified and legally usable, add local font files under `src/assets/fonts/`, declare `@font-face`, and retain `font-display: swap`.

### Layout

- Fluid page gutters use `clamp()`.
- A centered max-width container provides a predictable content boundary.
- Type scales use `clamp()` for fluid sizing.
- Spacing uses a small, named scale.
- Breakpoints are centralized as CSS custom properties for documentation; media queries use explicit values because custom properties cannot be substituted into media-query conditions.

### Motion

Motion tokens are defined for later use. No animation system is introduced in this phase. All future non-essential motion must respect `prefers-reduced-motion`.

## Responsive ranges

- Small screens: up to 39.99rem
- Medium screens: 40rem to 63.99rem
- Large screens: 64rem and above

These are implementation breakpoints, not claims about Shopify's internal breakpoint values.

## Change control

When exact reference measurements become available, update the tokens and this document together. Avoid arbitrary component-level overrides; explain exceptions where necessary.