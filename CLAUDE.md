# TenSky Wholesale website

Static Astro showcase site built from the design handoff in `handoff/`. No server: forms open WhatsApp with the details filled in. See `README.md` for structure and commands.

## Sources, in order of authority
1. `handoff/docs/changes.md`: the client's confirmed changes
2. `handoff/docs/original-brief.txt`: the client's brief
3. `handoff/reference/`: the chosen design (B, light-led) and its behaviour
4. The other files in `handoff/docs/`

If they disagree, the higher one wins. Tell the user about the disagreement.

## Rules from the client
- Logos: use the files in `src/assets/brand/` exactly as supplied. No redrawing, recolouring or stretching. They have a dark background baked in, so they only sit on the dark header, footer or panels.
- No public prices. No specific credit days. No real third-party brand logos or names.
- No fake testimonials, statistics or certifications. Placeholders stay visibly bracketed, e.g. `[Retailer quote placeholder]`.
- Quality badges are generic shapes, not official BIS marks.
- No real map embeds. No autoplay video.
- Coming-soon categories (Cosmetics, Ladies' Suits, Packaging, Utensils, LED Lighting) appear only as "Coming soon".
- English first, with an "EN | हिंदी" toggle in the header.
- WCAG AA contrast, visible focus states, alt text, body text at least 16px on mobile.
- Mobile-first, fast and light. Motion only as a subtle fade, disabled under `prefers-reduced-motion`.
- Gold is for emphasis only. Tone: plain, direct, trade-savvy.

## Working here
- Business facts that are not yet known stay as bracketed placeholders in `src/config/site.ts` (or the data files). Don't invent them.
- Form rules and WhatsApp message building live in `src/lib/forms.ts`; change them in one place.
- Internal links and image paths go through `url()` from `src/lib/url.ts` (the site is served under a base path on GitHub Pages).
- `npm run build` (includes `astro check`) and `npm test` should pass before committing.
