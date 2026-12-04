# TenSky Wholesale website

B2B website for TenSky Wholesale, a multi-category distributor for independent retailers in Delhi NCR. Built from the design handoff in [`handoff/`](handoff/) (direction B, light-led).

## Stack

- **[Astro 5](https://astro.build)**, fully static: every page is plain HTML, with no server. The only JavaScript is one small script (menu, language toggle, enquiry list, form checks, scroll fade).
- Host the built `dist/` folder on any static host (Netlify, Vercel, Cloudflare Pages, GitHub Pages, or any web server).
- Fonts are self-hosted (Fontsource): Michroma, Inter, Noto Sans Devanagari.
- Plain CSS with design tokens (`src/styles/tokens.css`), no framework.

## Commands

| Command | What it does |
|---|---|
| `npm install` | Install dependencies |
| `npm run dev` | Dev server at http://localhost:4321 |
| `npm run build` | Type-check, then build the static site to `dist/` |
| `npm run preview` | Serve the built site locally |
| `npm test` | Unit tests for form checks and WhatsApp messages |

Set `SITE_URL` (see `.env.example`) before building for production, and the real WhatsApp number in `src/config/site.ts`: until then the WhatsApp links open without a number.

## Publishing (GitHub Pages)

`.github/workflows/deploy.yml` builds the site and publishes it on every push to `main`.
One-time setup: repo **Settings → Pages → Build and deployment → Source: GitHub Actions**.
The site is then at https://digitalsmartdesk-cmyk.github.io/tenskywholesale/.

The workflow sets the address and base path automatically, including for a custom domain later.
Internal links and images go through `url()` in `src/lib/url.ts` so they work under `/tenskywholesale/`: use it for any new link.

## Where things are

| Path | Contents |
|---|---|
| `src/config/site.ts` | **Phone, WhatsApp, email, address, GSTIN, hours, gifting details.** Every placeholder lives here. |
| `src/data/categories.json` | Categories, products, features, checklists, image paths |
| `src/data/content.ts` | Copy shared across pages (steps, terms, FAQ, kits, badges, gift sets) |
| `src/lib/forms.ts` | Form fields, validation rules, messages, and how each form's WhatsApp message is built |
| `src/pages/` | One file per route; `categories/[slug].astro` is the shared category template |
| `src/components/` | Header, footer, hero, cards, steps, FAQ, enquiry list, form fields… |
| `src/scripts/` | Browser behaviour |
| `public/images/products/` | Placeholder product illustrations (swap for real photos, same file names or update the JSON) |
| `src/assets/brand/` | The two logo files, unaltered (resized copies are generated at build) |
| `handoff/` | The original design handoff: brief, client changes, reference pages, notes |

## Routes

`/`, `/categories`, `/categories/hosiery-intimates`, `/categories/footwear`, `/categories/mobile-accessories`, `/categories/car-accessories`, `/for-retailers`, `/for-brands`, `/quality`, `/corporate-gifting`, `/about`, `/contact`, plus a 404 page.

## Behaviour

- **Enquiry list** (instead of a cart): one list across all categories, saved in the browser, starts empty; the header shows the count. Send it on WhatsApp (pre-filled message) or by form. Shown on each category page and on `/categories`.
- **Forms send on WhatsApp** (showcase setup, no server): fields are checked on blur (only if filled) and on submit, with a summary message and per-field errors. A valid form opens WhatsApp with the details filled in; the visitor presses send there. Nothing is stored on the site. Add `?formState=errors` or `?formState=success` to a form page to preview those states.
- **Catalogue uploads** (For Brands) are not possible without a server, so the form asks suppliers to attach files in WhatsApp or email them.
- **Links that pre-fill forms**: "Request a starter kit" and "Add to bulk enquiry" tick the matching option (`?pick=<option>`).
- **Moving to real form submissions later**: add a form service or a small server endpoint, and post to it from `src/scripts/forms.ts`. The rules in `src/lib/forms.ts` can be reused on the server.
- **Language toggle**: "EN | हिंदी" is in place; Hindi pages do not exist yet, so choosing हिंदी shows a "coming soon" notice. Set `hindiAvailable` in `site.ts` and add Hindi routes once a translation is supplied.
- **Motion**: subtle fade on scroll, off under `prefers-reduced-motion`.
- **Social previews**: every page has a title, description and Open Graph tags (WhatsApp uses these).

## Before launch

See [`handoff/docs/open-items.md`](handoff/docs/open-items.md). In short, still needed from the client:

- Phone, WhatsApp, email, warehouse address, GSTIN, opening hours → `src/config/site.ts`
- Product specs, warranty periods, return window, gifting details
- Founder story, team, real product photos, seasonal banner artwork, transparent logo file
- Hindi translation
- Privacy policy, domain and hosting

Also needing the client's confirmation: the "Next-day top-ups in the areas we serve" wording, designer-drafted copy (checklists, "Our promise", About values, Quality page), and that every compliance claim is true of actual stock.
