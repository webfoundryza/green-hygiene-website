/**
 * Prefix a public-folder path with the site's base path, so the site works at
 * the domain root (Netlify) and under a sub-folder (GitHub Pages, e.g.
 * /green-hygiene-website/). Set at build time via BASE_PATH (vite.config.ts).
 */
export function asset(path: string) {
  return import.meta.env.BASE_URL + path.replace(/^\//, "")
}

/** The base path without a trailing slash ("" at the domain root). */
export const basePath = import.meta.env.BASE_URL.replace(/\/$/, "")
