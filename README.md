# TenSky Wholesale website

B2B website for TenSky Wholesale, a multi-category distributor for independent retailers in Delhi NCR. Built from the design handoff in [`handoff/`](handoff/) (direction B, light-led).

## Stack

- **[Astro 5](https://astro.build)**: every page is prerendered to static HTML. The only JavaScript sent to the browser is one small script (menu, language toggle, enquiry list, form checks, scroll fade).
- **Node adapter** (`@astrojs/node`, standalone) for the form endpoint `POST /api/forms/:form`. To host on Vercel or Netlify instead, swap the adapter in `astro.config.mjs`.
- Fonts are self-hosted (Fontsource): Michroma, Inter, Noto Sans Devanagari.
- Plain CSS with design tokens (`src/styles/tokens.css`), no framework.

## Commands

| Command | What it does |
|---|---|
| `npm install` | Install dependencies |
| `npm run dev` | Dev server at http://localhost:4321 |
| `npm run build` | Type-check, then build to `dist/` |
| `npm start` | Run the built site (static pages + form endpoint) |
| `npm test` | Unit tests for validation and form handling |

Copy `.env.example` to `.env` and set `SITE_URL` before building for production.

## Where things are

| Path | Contents |
|---|---|
| `src/config/site.ts` | **Phone, WhatsApp, email, address, GSTIN, hours, gifting details.** Every placeholder lives here. |
| `src/data/categories.json` | Categories, products, features, checklists, image paths |
| `src/data/content.ts` | Copy shared across pages (steps, terms, FAQ, kits, badges, gift sets) |
| `src/lib/forms.ts` | Form fields, validation rules and messages, used by browser **and** server |
| `src/lib/submit.ts`, `src/lib/deliver.ts` | Server-side checks, spam protection, saving and forwarding submissions |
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
- **Forms**: checked on blur (only if filled) and on submit, with a summary message and per-field errors; success panel replaces the form. They work without JavaScript too. The server repeats every check. Add `?formState=errors` or `?formState=success` to a form page to preview those states.
- **Links that pre-fill forms**: "Request a starter kit" and "Add to bulk enquiry" tick the matching option (`?pick=<option>`).
- **Spam protection**: hidden honeypot field, a minimum fill time, and a per-address rate limit.
- **Submissions** are saved under `SUBMISSIONS_DIR` (one folder each, uploads included) and, if `FORM_WEBHOOK_URL` is set, POSTed there as JSON. Nobody is notified until that is set up.
- **Language toggle**: "EN | हिंदी" is in place; Hindi pages do not exist yet, so choosing हिंदी shows a "coming soon" notice. Set `hindiAvailable` in `site.ts` and add Hindi routes once a translation is supplied.
- **Motion**: subtle fade on scroll, off under `prefers-reduced-motion`.
- **Social previews**: every page has a title, description and Open Graph tags (WhatsApp uses these).

## Before launch

See [`handoff/docs/open-items.md`](handoff/docs/open-items.md). In short, still needed from the client:

- Phone, WhatsApp, email, warehouse address, GSTIN, opening hours → `src/config/site.ts`
- Product specs, warranty periods, return window, gifting details
- Founder story, team, real product photos, seasonal banner artwork, transparent logo file
- Hindi translation
- Where form submissions should go (email address or service), privacy policy, domain and hosting

Also needing the client's confirmation: the "Next-day top-ups in the areas we serve" wording, designer-drafted copy (checklists, "Our promise", About values, Quality page), and that every compliance claim is true of actual stock.
