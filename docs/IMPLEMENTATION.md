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