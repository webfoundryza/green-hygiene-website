import path from "path"
import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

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

// https://vite.dev/config/
export default defineConfig({
  // "/" for Netlify (domain root). The GitHub Pages workflow builds with
  // BASE_PATH=/green-hygiene-website/ because Pages serves from a sub-folder.
  base: process.env.BASE_PATH || "/",
  plugins: [stripRemoteImages(), react(), tailwindcss()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
})
