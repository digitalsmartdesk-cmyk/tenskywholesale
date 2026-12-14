# TenSky Wholesale store

The whole site is the TenSky store: a single page (`/`) with its own view state (shop, product, cart, checkout, order placed), built as a React island inside a static Astro shell. The store's design handoff (not checked into this repo) is the source of truth: its `README.md`, `design/Main.dc.html`, `data/catalogue.json`, `data/business-logic.js` and `assets/` are what the code in `src/store/` is built from — if the live store ever differs from that handoff, match the handoff.

There used to be a separate marketing/information site (About, For Retailers, For Brands, Quality, Corporate Gifting, Contact, category pages). It has been removed; the store is the only thing here now. Its own design handoff is kept at [`handoff/`](handoff/) for history only — it no longer describes anything live.

## Stack

- **[Astro 5](https://astro.build)**, static output, with one React island (`@astrojs/react`) for the store (`src/store/`).
- Host the built `dist/` folder on any static host (GitHub Pages, Netlify, Vercel, Cloudflare Pages).
- Fonts are self-hosted (Fontsource): Inter (everything) and Michroma (the home heading only).

## Commands

| Command | What it does |
|---|---|
| `npm install` | Install dependencies |
| `npm run dev` | Dev server at http://localhost:4321 |
| `npm run build` | Type-check, then build the static site to `dist/` |
| `npm run preview` | Serve the built site locally |
| `npm test` | Unit tests |

Set `SITE_URL` (see `.env.example`) before building for production.

## Publishing (GitHub Pages)

`.github/workflows/deploy.yml` builds the site and publishes it on every push to `main`.
The site is at https://digitalsmartdesk-cmyk.github.io/tenskywholesale/, or the custom domain in `CNAME`.

Internal links and images go through `url()` in `src/lib/url.ts` so they work under a base path: use it for any new link.

## Where things are

| Path | Contents |
|---|---|
| `src/pages/index.astro` | The whole site: mounts the store |
| `src/pages/404.astro` | Not-found page, links back to `/` |
| `src/store/` | The store itself: `StorePortal.jsx` (view state), `components/`, `products.js` (catalogue data + business logic), `store.css` |
| `src/config/site.ts` | Site name and canonical URL |
| `src/assets/brand/` | The two logo files, unaltered (resized copies generated at build) |
| `public/images/` | Product and category images used by the store |
| `handoff/` | The old marketing site's design handoff (historical only; that site is gone) |

`/shop` and `/shop/` redirect to `/` (configured in `astro.config.mjs`); the store used to live there.

## Behaviour

- Buyers order in whole sets; no backend. "Place order" is client-side only — moving this to a real order API or a WhatsApp hand-off is still open.
- Social previews: the page has a title, description and Open Graph tags.
