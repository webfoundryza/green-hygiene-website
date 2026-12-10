import path from "path"
import fs from "fs"
import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { absoluteUrl, allPages, headHtml, notFoundMeta } from './src/seo/meta'

/**
 * Supplier (nuwkem.co.za) photo URLs stay in content/*.json as a record for
 * scripts/fetch-nuwkem-images.mjs, but must never reach the browser until
 * image rights are confirmed. This blanks every non-local `image` value in
 * the catalogue JSON at build time, so the bundle cannot hotlink them.
 */
function stripRemoteImages(): Plugin {
  return {
    name: 'gh-strip-remote-images',
    enforce: 'pre',
    transform(code, id) {
      if (!/[\\/]content[\\/](products|refills)\.json$/.test(id)) return null
      const data = JSON.parse(code)
      for (const list of Object.values(data)) {
        if (!Array.isArray(list)) continue
        for (const item of list) {
          if (typeof item?.image === 'string' && !(item.image.startsWith('/') && !item.image.startsWith('//'))) {
            item.image = ''
          }
        }
      }
      return { code: JSON.stringify(data), map: null }
    },
  }
}

/**
 * Search engines and link previews read each URL's HTML before any
 * JavaScript runs. After the build, write one HTML file per page (copies of
 * index.html with that page's title, description, share tags and structured
 * data), a 404.html, and sitemap.xml. Real pages then return 200 with the
 * right details; unknown URLs get a proper 404.
 *
 * VITE_SEO_NOINDEX=1 (the private GitHub Pages preview) marks every page
 * noindex so the preview never competes with the live site in Google.
 */
function seoPages(): Plugin {
  let outDir = 'dist'
  return {
    name: 'gh-seo-pages',
    apply: 'build',
    configResolved(c) {
      outDir = path.resolve(c.root, c.build.outDir)
    },
    closeBundle() {
      const noindex = process.env.VITE_SEO_NOINDEX === '1'
      const template = fs.readFileSync(path.join(outDir, 'index.html'), 'utf8')
      const block = /<!-- seo:start[\s\S]*?<!-- seo:end -->/
      if (!block.test(template)) throw new Error('index.html is missing the <!-- seo:start --> … <!-- seo:end --> block')
      const render = (meta: Parameters<typeof headHtml>[0]) =>
        template.replace(block, () => headHtml(meta, { noindex }))

      const pages = allPages()
      for (const page of pages) {
        const dir = path.join(outDir, page.path)
        fs.mkdirSync(dir, { recursive: true })
        fs.writeFileSync(path.join(dir, 'index.html'), render(page))
      }
      fs.writeFileSync(path.join(outDir, '404.html'), render(notFoundMeta))

      const today = new Date().toISOString().slice(0, 10)
      const urls = pages
        .filter((p) => p.sitemap && !p.noindex)
        .map(
          (p) =>
            `  <url><loc>${absoluteUrl(p.path)}</loc><lastmod>${today}</lastmod><priority>${(p.priority ?? 0.5).toFixed(1)}</priority></url>`
        )
      fs.writeFileSync(
        path.join(outDir, 'sitemap.xml'),
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`
      )
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  // "/" for Netlify (domain root). The GitHub Pages workflow builds with
  // BASE_PATH=/green-hygiene-website/ because Pages serves from a sub-folder.
  base: process.env.BASE_PATH || "/",
  plugins: [stripRemoteImages(), react(), tailwindcss(), seoPages()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
})
