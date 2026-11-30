#!/usr/bin/env node
// Captures the small page previews shown when hovering a fruit on the home
// page tree (public/previews/*.jpg). Re-run after big page changes:
//
//   npm run build && npx vite preview --port 4173 &
//   node scripts/capture-previews.mjs [http://localhost:4173]
//
// Needs Playwright with Chromium (npm i -D playwright && npx playwright install chromium).
import { createRequire } from "node:module"
import { fileURLToPath } from "node:url"
import { dirname, resolve } from "node:path"

const BASE = process.argv[2] ?? "http://localhost:4173"
const OUT = resolve(dirname(fileURLToPath(import.meta.url)), "..", "public", "previews")
const PAGES = [
  { name: "shop", path: "/shop" },
  { name: "refills", path: "/refills" },
  { name: "services", path: "/services" },
  { name: "about", path: "/about" },
  { name: "planner", path: "/refills#planner" },
  { name: "quote", path: "/#contact" },
]

// project install first; fall back to a globally installed Playwright (NODE_PATH)
const { chromium } = await import("playwright").catch(() => createRequire(import.meta.url)("playwright"))
const browser = await chromium.launch()
// 1280 × 800 page rendered at 0.4375 scale → 560 × 350 image
const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 }, deviceScaleFactor: 0.4375, reducedMotion: "reduce" })
await ctx.addInitScript(() => {
  sessionStorage.setItem("gh_tree_intro_seen", "1")
  localStorage.setItem("gh_fruit_hint_seen", "1")
})
const page = await ctx.newPage()
await page.route(/google\.com/, (r) => r.abort())
for (const p of PAGES) {
  await page.goto(BASE + p.path, { waitUntil: "load" })
  await page.waitForTimeout(p.path.includes("#") ? 1500 : 600)
  await page.screenshot({ path: `${OUT}/${p.name}.jpg`, type: "jpeg", quality: 78 })
  console.log("saved", `public/previews/${p.name}.jpg`)
}
await browser.close()
