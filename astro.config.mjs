// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import react from '@astrojs/react';

// The whole site is the TenSky store: a single static page with a React
// island (see src/pages/index.astro). Host the dist/ folder anywhere.
export default defineConfig({
  site: process.env.SITE_URL || 'https://www.example.com',
  // Path the site lives under: '/tenskywholesale' on GitHub Pages, '/' on its own domain.
  base: process.env.BASE_PATH || '/',
  output: 'static',
  integrations: [sitemap({ filter: (page) => !page.includes('/404') }), react()],
  // The store used to live at /shop; keep that URL working.
  redirects: { '/shop': '/' },
});
