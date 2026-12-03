# Build notes

Written by the designer. Suggestions are marked as such.

## Routes
Route paths are suggestions.

| Page | Route | Mobile design |
|---|---|---|
| Home | `/` | Yes |
| Categories overview | `/categories` | Yes |
| Hosiery & Intimates | `/categories/hosiery-intimates` | Yes |
| Footwear | `/categories/footwear` | Yes |
| Mobile Accessories | `/categories/mobile-accessories` | Yes |
| Car Accessories | `/categories/car-accessories` | Yes |
| For Retailers | `/for-retailers` | Yes |
| For Brands & Manufacturers | `/for-brands` | No |
| Quality & Compliance | `/quality` | Yes |
| Corporate Gifting | `/corporate-gifting` | Yes |
| About TenSky | `/about` | Yes |
| Contact | `/contact` | Yes |

The four category pages share one template, driven by `data/categories.json`.

## Shared components
- Header: logo left, nav, gold "Open a trade account", teal outline "WhatsApp us", "EN | हिंदी" toggle, enquiry list count. On mobile it collapses to a menu.
- Mobile sticky bottom bar: "WhatsApp" and "Call".
- Floating WhatsApp button (desktop, bottom right).
- Footer: logo, description, quick links, categories, contact block, GSTIN, "© TenSky Wholesale".
- Page hero, section heading with 2px gold rule, category card, product card, process steps, trade terms, starter kit card, FAQ accordion, form fields, badges, CTA band.

## Layout
- Only two widths were designed: 390px and 1440px. Choosing breakpoints and tablet layouts is part of the build.
- For Brands has no mobile design. The reference's mobile links open the desktop page. Design its mobile layout from the For Retailers form pattern.
- Fixed section heights in the reference come from the design canvas. Let content set height in the build.

## Motifs
Thin gold rules; corner frames; a teal swoosh used at most twice per page; generic shield badges; cards get a thin gold frame on hover, no heavy shadows.

## Logo
Both supplied PNGs have a dark background baked in. The reference never edits the files; it crops and feathers them with CSS on a `#03080D` header (see the inline styles on the logo images). Consequences:
- The header and footer need to stay dark.
- A transparent SVG or PNG from the client's logo designer would be better. Ask for one.
- You may generate resized copies for performance, keeping the artwork and proportions unchanged.

## Images
`assets/products/` holds flat illustrations. Real neutral product photos, with no brand names or logos visible, should replace them. Make image paths data-driven.

## Not in the reference, needed in the build
- Scroll fade or slide, respecting `prefers-reduced-motion`
- A working language toggle (the Hindi side is visual only)
- One enquiry list shared across the site (see `forms.md`)
- Form submission, spam protection, file upload handling
- Real `tel:`, `mailto:` and WhatsApp links
- Page titles, descriptions and social preview tags (WhatsApp link previews matter here)

## Stack (suggestion only, the client has not chosen one)
A mostly static site, for example Astro with small interactive islands, suits "fast and light". Self-host the fonts. The forms need a small server endpoint or a form service.
