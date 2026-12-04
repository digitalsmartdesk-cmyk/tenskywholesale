/**
 * Prefixes a site path with the base path the site is served from.
 * On GitHub Pages that is /tenskywholesale; on a custom domain it is empty.
 * Use it for every internal link and image: url('/contact'), url(product.image).
 */
const base = import.meta.env.BASE_URL.replace(/\/$/, '');

export const url = (path: string) => (path.startsWith('/') ? base + path : path);

/** The current path without the base, for comparing against nav links. */
export const stripBase = (path: string) => (base && path.startsWith(base) ? path.slice(base.length) || '/' : path);
