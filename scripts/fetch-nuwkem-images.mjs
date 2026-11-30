#!/usr/bin/env node
// Mirror supplier (Nuwkem / TICRA™) product photos into the site.
//
// ⚠️  DO NOT RUN until the client has confirmed IN WRITING that they hold the
//     rights to use these photos (e.g. a distribution agreement that covers
//     marketing imagery). The photos belong to Nuwkem.
//
// What it does (once rights are confirmed):
//   1. Reads every remote `image` URL from content/products.json and
//      content/refills.json.
//   2. Downloads each unique URL once and converts it to WebP (sharp).
//   3. Saves it under public/products/<group>/<name>.webp.
//   4. Writes content/image-manifest.json: local path, source URL, licence
//      status, and which products use it.
//   5. Rewrites the `image` paths in the JSON to the local files.
//
// Usage:
//   node scripts/fetch-nuwkem-images.mjs --dry-run
//       Lists what would be fetched. Makes NO network requests.
//
//   npm i -D sharp
//   node scripts/fetch-nuwkem-images.mjs --rights-confirmed "<agreement reference and date>"
//       Fetches, converts and rewrites. The reference is stored in the
//       manifest as the licence status for every image.
import { mkdir, readFile, writeFile } from "node:fs/promises"
import { existsSync } from "node:fs"
import { dirname, resolve } from "node:path"
import { fileURLToPath } from "node:url"

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..")
const SOURCES = [
  { file: "content/products.json", key: "products" },
  { file: "content/refills.json", key: "refills" },
]
const MANIFEST = "content/image-manifest.json"
const ALLOWED_HOSTS = new Set(["nuwkem.co.za", "www.nuwkem.co.za"])
const CONCURRENCY = 4

const args = process.argv.slice(2)
const dryRun = args.includes("--dry-run")
const rightsIdx = args.indexOf("--rights-confirmed")
const rightsRef = rightsIdx >= 0 ? (args[rightsIdx + 1] ?? "").trim() : ""

if (!dryRun && (!rightsRef || rightsRef.startsWith("--"))) {
  console.error(
    [
      "Refusing to download supplier photos.",
      "",
      "These images belong to Nuwkem. Only run this after the client confirms in",
      "writing that they hold the rights to use them, then pass a reference:",
      "",
      '  node scripts/fetch-nuwkem-images.mjs --rights-confirmed "Distribution agreement ref ABC-123, signed 2027-01-15"',
      "",
      "Or preview without any network requests:",
      "",
      "  node scripts/fetch-nuwkem-images.mjs --dry-run",
    ].join("\n")
  )
  process.exit(1)
}

const slug = (s) =>
  s
    .toLowerCase()
    .replace(/\.[a-z0-9]+$/, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80)

// ── 1. collect ───────────────────────────────────────────────────────────────
const docs = []
const byUrl = new Map() // url -> { url, group, local, products: [] }
for (const src of SOURCES) {
  const path = resolve(ROOT, src.file)
  const json = JSON.parse(await readFile(path, "utf8"))
  docs.push({ ...src, path, json })
  for (const item of json[src.key]) {
    const url = item.image
    if (typeof url !== "string" || !/^https?:\/\//i.test(url)) continue
    let host
    try {
      host = new URL(url).hostname
    } catch {
      console.warn(`skip (bad URL) ${item.id}: ${url}`)
      continue
    }
    if (!ALLOWED_HOSTS.has(host)) {
      console.warn(`skip (not a Nuwkem URL) ${item.id}: ${url}`)
      continue
    }
    if (!byUrl.has(url)) {
      const group = slug(item.group || item.id)
      const name = slug(decodeURIComponent(new URL(url).pathname.split("/").pop() || item.id))
      byUrl.set(url, { url, group, local: `/products/${group}/${name}.webp`, products: [] })
    }
    byUrl.get(url).products.push(item.id)
  }
}

// keep local filenames unique
const seen = new Map()
for (const entry of byUrl.values()) {
  const n = (seen.get(entry.local) ?? 0) + 1
  seen.set(entry.local, n)
  if (n > 1) entry.local = entry.local.replace(/\.webp$/, `-${n}.webp`)
}

const entries = [...byUrl.values()]
const refs = entries.reduce((n, e) => n + e.products.length, 0)
console.log(`${entries.length} unique supplier image URLs (${refs} product references).`)

if (dryRun) {
  for (const e of entries) console.log(`  ${e.local}  ←  ${e.url}  [${e.products.join(", ")}]`)
  console.log("\nDry run: nothing downloaded, nothing written.")
  process.exit(0)
}

// ── 2–3. download + convert ──────────────────────────────────────────────────
let sharp
try {
  sharp = (await import("sharp")).default
} catch {
  console.error("This script needs sharp for WebP conversion. Install it first:  npm i -D sharp")
  process.exit(1)
}

const failures = []
async function processEntry(e) {
  const out = resolve(ROOT, "public", e.local.replace(/^\//, ""))
  if (existsSync(out)) return
  const res = await fetch(e.url, { headers: { "User-Agent": "green-hygiene-site-image-sync" } })
  if (!res.ok) throw new Error(`HTTP ${res.status}`)
  const buf = Buffer.from(await res.arrayBuffer())
  await mkdir(dirname(out), { recursive: true })
  await sharp(buf).resize({ width: 1000, height: 1000, fit: "inside", withoutEnlargement: true }).webp({ quality: 82 }).toFile(out)
  console.log(`  ✓ ${e.local}`)
}
const queue = [...entries]
await Promise.all(
  Array.from({ length: CONCURRENCY }, async () => {
    for (let e = queue.shift(); e; e = queue.shift()) {
      try {
        await processEntry(e)
      } catch (err) {
        failures.push(e)
        console.error(`  ✗ ${e.url}: ${err.message}`)
      }
    }
  })
)
const ok = entries.filter((e) => !failures.includes(e))

// ── 4. manifest ──────────────────────────────────────────────────────────────
const manifestPath = resolve(ROOT, MANIFEST)
const previous = existsSync(manifestPath) ? JSON.parse(await readFile(manifestPath, "utf8")).images ?? [] : []
const merged = new Map(previous.map((m) => [m.local, m]))
const now = new Date().toISOString()
for (const e of ok) {
  merged.set(e.local, {
    local: e.local,
    sourceUrl: e.url,
    licenceStatus: `rights confirmed by client: ${rightsRef}`,
    fetchedAt: now,
    products: e.products,
  })
}
await writeFile(
  manifestPath,
  JSON.stringify({ generatedBy: "scripts/fetch-nuwkem-images.mjs", images: [...merged.values()] }, null, 2) + "\n"
)

// ── 5. rewrite JSON paths (only for files that downloaded) ──────────────────
const localFor = new Map(ok.map((e) => [e.url, e.local]))
for (const doc of docs) {
  let changed = 0
  for (const item of doc.json[doc.key]) {
    const local = localFor.get(item.image)
    if (local) {
      item.image = local
      changed++
    }
  }
  if (changed) {
    await writeFile(doc.path, JSON.stringify(doc.json, null, 2) + "\n")
    console.log(`updated ${changed} image paths in ${doc.file}`)
  }
}

console.log(`\nDone: ${ok.length} saved, ${failures.length} failed. Manifest: ${MANIFEST}`)
if (failures.length) process.exit(2)
