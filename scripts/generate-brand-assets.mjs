// Generates the favicon set + Open Graph share image from the REAL Green
// Hygiene logo artwork (no redrawing). Run with: npm run assets
//
// Sources (committed in /public/brand):
//   logo.png   — full logo (446x80, transparent)
//   emblem.png — just the icon mark, cropped from the logo (68x80, transparent)
import { Resvg } from "@resvg/resvg-js"
import { readFileSync, writeFileSync, mkdirSync } from "node:fs"
import { fileURLToPath } from "node:url"
import { dirname, resolve } from "node:path"

const __dirname = dirname(fileURLToPath(import.meta.url))
const PUBLIC = resolve(__dirname, "..", "public")
mkdirSync(PUBLIC, { recursive: true })

const dataUri = (p) =>
  `data:image/png;base64,${readFileSync(p).toString("base64")}`
const EMBLEM = dataUri(resolve(PUBLIC, "brand", "emblem.png")) // 68x80
const LOGO = dataUri(resolve(PUBLIC, "brand", "logo.png")) // 446x80

const GREEN = "#4faf3e"
const GREEN_DEEP = "#3a8c2c"
const BLUE = "#5bc2e7"
const RASPBERRY = "#c02060"
const INK = "#0c1f12"
const MUTED = "#5b6b60"

// ---- favicon (real emblem, transparent, for browser tabs) ----
const faviconSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80">
  <image href="${EMBLEM}" x="9.4" y="4" width="61.2" height="72"
         preserveAspectRatio="xMidYMid meet"/>
</svg>`

// ---- app icon (real emblem on opaque rounded bg, for iOS home screen) ----
const appIconSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 180">
  <rect width="180" height="180" rx="40" fill="#f3faf0"/>
  <image href="${EMBLEM}" x="40.7" y="32" width="98.6" height="116"
         preserveAspectRatio="xMidYMid meet"/>
</svg>`

// ---- Open Graph share card (1200x630), real full logo ----
const ogSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 630">
  <defs>
    <linearGradient id="swoosh" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="${GREEN}"/>
      <stop offset="0.5" stop-color="${BLUE}"/>
      <stop offset="1" stop-color="${RASPBERRY}"/>
    </linearGradient>
    <linearGradient id="text" x1="0" y1="0" x2="1" y2="0.2">
      <stop offset="0" stop-color="${GREEN_DEEP}"/>
      <stop offset="0.55" stop-color="${BLUE}"/>
      <stop offset="1" stop-color="${RASPBERRY}"/>
    </linearGradient>
  </defs>

  <rect width="1200" height="630" fill="#ffffff"/>

  <!-- faint real-emblem watermark -->
  <image href="${EMBLEM}" x="854" y="135" width="306" height="360" opacity="0.06"
         preserveAspectRatio="xMidYMid meet"/>

  <!-- real logo lockup -->
  <image href="${LOGO}" x="86" y="84" width="300" height="53.8"
         preserveAspectRatio="xMidYMid meet"/>

  <!-- headline -->
  <text x="88" y="318" font-family="Segoe UI, Arial, sans-serif"
        font-size="92" font-weight="700" fill="${INK}">Making it</text>
  <text x="88" y="428" font-family="Segoe UI, Arial, sans-serif"
        font-size="92" font-weight="700" fill="url(#text)">more than clean.</text>

  <!-- sub -->
  <text x="90" y="510" font-family="Segoe UI, Arial, sans-serif"
        font-size="34" fill="${MUTED}">Washroom hygiene products &amp; services · Cape Town</text>

  <!-- bottom swoosh bar -->
  <rect x="0" y="614" width="1200" height="16" fill="url(#swoosh)"/>
</svg>`

function renderPng(svg, width, outfile) {
  const r = new Resvg(svg, { fitTo: { mode: "width", value: width } })
  writeFileSync(resolve(PUBLIC, outfile), r.render().asPng())
}

writeFileSync(resolve(PUBLIC, "favicon.svg"), faviconSvg.trim())
renderPng(faviconSvg, 32, "favicon-32.png")
renderPng(faviconSvg, 16, "favicon-16.png")
renderPng(appIconSvg, 180, "apple-touch-icon.png")
renderPng(ogSvg, 1200, "og-image.png")

console.log("✓ brand assets written to /public (from real logo artwork)")
