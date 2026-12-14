# TenSky Wholesale store

The whole site is the TenSky store, at `/` (see `src/pages/index.astro`, `src/store/`). There is no separate marketing/information site any more. See `README.md` for structure and commands.

## Source of truth

The store's design handoff (`README.md`, `design/Main.dc.html`, `data/catalogue.json`, `data/business-logic.js`, `assets/`) is not checked into this repo, but it is what `src/store/` is built from. If the live store ever differs from that handoff, match the handoff.

## Rules from the client
- Logos: use the files in `src/assets/brand/` exactly as supplied. No redrawing, recolouring or stretching. They have a dark background baked in, so they only sit on dark (the store's header and footer).
- All prices are placeholders. No fake testimonials, statistics or certifications. Keep the catalogue's bracketed placeholders (e.g. `Sizes: [size run]`) as they are until the client supplies real values — don't invent them.
- WCAG AA contrast, visible focus states, alt text.
- Gold is for emphasis only (primary buttons, the cart button).

## Working here
- Catalogue data and business logic (set sizes, caps, totals) live in `src/store/products.js`; change them in one place.
- Internal links and image paths go through `url()` from `src/lib/url.ts` (the site is served under a base path on GitHub Pages).
- `npm run build` (includes `astro check`) and `npm test` should pass before committing.
