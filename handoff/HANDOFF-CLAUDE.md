# TenSky Wholesale website

B2B website for a multi-category distributor in Delhi NCR. Main audience: independent retailers, mostly on phones, often arriving from a WhatsApp link.

## Sources, in order of authority
1. `docs/changes.md`: the client's confirmed changes
2. `docs/original-brief.txt`: the client's brief
3. `reference/`: the design in the direction the client chose (B, light-led), and its behaviour
4. The other files in `docs/`: notes written by the designer (Claude)

If they disagree, the higher one wins. Tell the user about the disagreement.

## Rules from the client
- Logos: use the files in `assets/brand/` exactly as supplied. No redrawing, recolouring or stretching.
- No public prices. No specific credit days. No real third-party brand logos or names.
- No fake testimonials, statistics or certifications. Keep placeholders clearly marked, e.g. `[Retailer quote placeholder]`.
- Quality badges are generic shapes, not official BIS marks.
- No real map embeds. No autoplay video.
- Coming-soon categories (Cosmetics, Ladies' Suits, Packaging, Utensils, LED Lighting) appear only as "Coming soon". The brands form also lists them, marked "(coming soon)".
- English first, with an "EN | हिंदी" toggle in the header.
- WCAG AA contrast, visible focus states, alt text, body text at least 16px on mobile.
- Mobile-first, fast and light. Limited imagery per section.
- Motion: subtle fade or slide on scroll only, disabled under `prefers-reduced-motion`.
- Gold is for emphasis only, never large blocks of body text.
- Tone: plain, direct, trade-savvy. No hype, no jargon.

## Using the reference
- `reference/` is a visual and behavioural spec, not production code. It uses inline styles, a throwaway runtime (`support.js`) and separate desktop and mobile files.
- Build one responsive page per route with real components and semantic HTML.
- Don't invent business facts. Anything in `docs/open-items.md` stays a visible placeholder, kept in one config file, until the user supplies it.
