// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// A fully static showcase site: every page is plain HTML. Forms send their
// details on WhatsApp, so no server is needed. Host the dist/ folder anywhere.
export default defineConfig({
  site: process.env.SITE_URL || 'https://www.example.com',
  // Path the site lives under: '/tenskywholesale' on GitHub Pages, '/' on its own domain.
  base: process.env.BASE_PATH || '/',
  output: 'static',
  integrations: [sitemap({ filter: (page) => !page.includes('/404') })],
});
