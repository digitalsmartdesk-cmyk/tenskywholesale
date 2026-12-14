/** Site-wide constants, read by every page for canonical URLs and social previews. */
export const site = {
  name: 'TenSky Wholesale',
  /** Used for canonical URLs, the sitemap and social previews. Set SITE_URL before building. */
  url: import.meta.env.SITE ?? 'https://www.example.com',
} as const;
