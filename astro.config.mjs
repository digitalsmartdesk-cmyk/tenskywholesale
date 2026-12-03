// @ts-check
import { defineConfig } from 'astro/config';
import node from '@astrojs/node';
import sitemap from '@astrojs/sitemap';

// Pages are prerendered to static HTML. Only the form endpoints run on the server.
// To deploy on Vercel or Netlify instead of a Node host, swap the adapter.
export default defineConfig({
  site: process.env.SITE_URL || 'https://www.example.com',
  output: 'static',
  adapter: node({ mode: 'standalone' }),
  integrations: [sitemap({ filter: (page) => !page.includes('/404') })],
  // The forms are public and use no cookies or sessions, so cross-site request forgery
  // does not apply. Spam is handled in src/lib/submit.ts (honeypot, timing) and a rate limit.
  security: { checkOrigin: false },
});
