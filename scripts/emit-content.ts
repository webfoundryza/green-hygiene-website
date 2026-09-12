import { writeFileSync, mkdirSync } from "node:fs"
import { fileURLToPath } from "node:url"
import { dirname, resolve } from "node:path"
import { products, refillProducts } from "../src/data/products.ts"

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..")
mkdirSync(resolve(root, "content"), { recursive: true })

// Dispensers: strip the derived name/unit (re-derived in code from groupName+finish)
const dispensers = products.map(({ name, unit, ...rest }) => rest)
void 0 // name/unit intentionally dropped

writeFileSync(
  resolve(root, "content/products.json"),
  JSON.stringify({ products: dispensers }, null, 2) + "\n"
)
// Refills: keep name + unit (these are real per-item content, not derived)
writeFileSync(
  resolve(root, "content/refills.json"),
  JSON.stringify({ refills: refillProducts }, null, 2) + "\n"
)

console.log(`wrote ${dispensers.length} dispensers, ${refillProducts.length} refills`)
