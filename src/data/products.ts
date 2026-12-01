import {
  Droplets, SprayCan, ScrollText, Hand, Wind,
  Trash2, Zap, Flame, Baby, Package, Leaf,
  type LucideIcon,
} from "lucide-react"
import productsJson from "../../content/products.json"
import refillsJson from "../../content/refills.json"

// ── Category types ──────────────────────────────────────────────────────────

export type CategoryId =
  | "soap" | "sanitiser" | "paper-towel" | "toilet-roll" | "air-care"
  | "waste-bins" | "hand-dryer" | "smoking" | "baby-changing" | "cleaning"
  | "soap-refills" | "sanitiser-refills" | "paper-refills" | "toilet-paper"
  | "air-refills" | "bin-supplies" | "urinal-care" | "accessories"

export type Category = {
  id: CategoryId
  label: string
  icon: LucideIcon
  accent: "green" | "blue" | "raspberry" | "lime"
}

export const categories: Category[] = [
  { id: "soap",          label: "Soap Dispensers",        icon: Droplets,  accent: "blue"      },
  { id: "sanitiser",     label: "Sanitiser",              icon: SprayCan,  accent: "green"     },
  { id: "paper-towel",   label: "Paper Towel",            icon: Hand,      accent: "lime"      },
  { id: "toilet-roll",   label: "Toilet Roll",            icon: ScrollText,accent: "raspberry" },
  { id: "air-care",      label: "Air Care",               icon: Wind,      accent: "blue"      },
  { id: "waste-bins",    label: "Waste Bins",             icon: Trash2,    accent: "raspberry" },
  { id: "hand-dryer",    label: "Hand Dryers",            icon: Zap,       accent: "lime"      },
  { id: "smoking",       label: "Smoking Stations",       icon: Flame,     accent: "raspberry" },
  { id: "baby-changing", label: "Baby Changing",          icon: Baby,      accent: "blue"      },
  { id: "cleaning",      label: "Cleaning & Accessories", icon: Package,   accent: "green"     },
]

export const refillCategories: Category[] = [
  { id: "soap-refills",      label: "Soap Refills",        icon: Droplets,  accent: "blue"      },
  { id: "sanitiser-refills", label: "Sanitiser Refills",   icon: SprayCan,  accent: "green"     },
  { id: "paper-refills",     label: "Paper Towel Refills", icon: Hand,      accent: "lime"      },
  { id: "toilet-paper",      label: "Toilet Paper",        icon: ScrollText,accent: "raspberry" },
  { id: "air-refills",       label: "Air Freshener",       icon: Wind,      accent: "blue"      },
  { id: "bin-supplies",      label: "Bin Supplies",        icon: Trash2,    accent: "raspberry" },
  { id: "urinal-care",       label: "Urinal Care",         icon: Leaf,      accent: "green"     },
  { id: "accessories",       label: "Accessories",         icon: Package,   accent: "lime"      },
]

// ── Finish types ────────────────────────────────────────────────────────────

export type Finish =
  | "pure-white"
  | "crescent-silver"
  | "graphite-black"
  | "ember-bronze-plastic"
  | "graphite-black-steel"
  | "velora-stainless"
  | "ember-bronze"
  | "pure-white-mild-steel"
  | "crescent-silver-steel"
  | "standard"

export const finishMeta: Record<
  Finish,
  { label: string; short: string; swatch: string; body: "plastic" | "steel" }
> = {
  "pure-white":            { label: "Pure White",             short: "White",        swatch: "#f3f4f4", body: "plastic" },
  "crescent-silver":       { label: "Crescent Silver",        short: "Silver",       swatch: "#c7ccd0", body: "plastic" },
  "graphite-black":        { label: "Graphite Black",         short: "Black",        swatch: "#2c2d31", body: "plastic" },
  "ember-bronze-plastic":  { label: "Ember Bronze",           short: "Bronze",       swatch: "#8a6a44", body: "plastic" },
  "graphite-black-steel":  { label: "Graphite Black Steel",   short: "Black Steel",  swatch: "#3c3d41", body: "steel"   },
  "velora-stainless":      { label: "Velora Stainless Steel", short: "Stainless",    swatch: "#aab0b6", body: "steel"   },
  "ember-bronze":          { label: "Ember Bronze Steel",     short: "Bronze Steel", swatch: "#7a5a34", body: "steel"   },
  "pure-white-mild-steel": { label: "Pure White Steel",       short: "White Steel",  swatch: "#dde0e0", body: "steel"   },
  "crescent-silver-steel": { label: "Crescent Silver Steel",  short: "Silver Steel", swatch: "#b0b5ba", body: "steel"   },
  "standard":              { label: "Standard",               short: "",             swatch: "#9ca3af", body: "plastic" },
}

// ── Images ──────────────────────────────────────────────────────────────────
//
// The catalogue JSON still records the supplier (nuwkem.co.za) image URL for
// most products. Those photos belong to Nuwkem and must not be hotlinked or
// mirrored until the client confirms in writing that they hold the rights.
// Until then only site-local paths (e.g. /products/soap-1100/pure-white.jpg
// or CMS uploads under /uploads/) are rendered; everything else falls back to
// the branded placeholder tile. scripts/fetch-nuwkem-images.mjs swaps the
// URLs for local files once rights are confirmed.

/** Returns a renderable, site-local image path, or null for the placeholder. */
export function localImage(src: string | undefined | null): string | null {
  if (!src) return null
  return src.startsWith("/") && !src.startsWith("//") ? src : null
}

// ── Product type ────────────────────────────────────────────────────────────

export type Product = {
  id: string
  name: string
  unit: string
  group: string
  groupName: string
  category: CategoryId
  brand: string
  finish: Finish
  code: string
  price: number
  image: string
  capacity?: string
  spec: string
  tag?: string
}

type RawProduct = Omit<Product, "name" | "unit">

// Product & refill data live in editable JSON (managed via the /admin CMS).
const rawProducts = productsJson.products as unknown as RawProduct[]

// ── Derived exports ─────────────────────────────────────────────────────────

export const products: Product[] = rawProducts.map((p) => ({
  ...p,
  name: p.finish === "standard"
    ? p.groupName
    : `${p.groupName} · ${finishMeta[p.finish].short}`,
  unit: "each",
}))

const refillHints: Partial<Record<CategoryId, string>> = {
  "soap":          "Need a soap refill?",
  "sanitiser":     "Need a sanitiser refill?",
  "paper-towel":   "Need paper towel refills?",
  "toilet-roll":   "Need toilet paper?",
  "air-care":      "Need a fragrance refill?",
  "waste-bins":    "Need bin liners?",
  "hand-dryer":    "Need a HEPA filter?",
  "cleaning":      "Need mop refills?",
}

export type ProductGroup = {
  group: string
  groupName: string
  category: CategoryId
  brand: string
  spec: string
  capacity?: string
  variants: Product[]
  refillHint: string
}

export const productGroups: ProductGroup[] = (() => {
  const map = new Map<string, ProductGroup>()
  for (const p of products) {
    if (!map.has(p.group)) {
      map.set(p.group, {
        group: p.group,
        groupName: p.groupName,
        category: p.category,
        brand: p.brand,
        spec: p.spec,
        capacity: p.capacity,
        variants: [],
        refillHint: refillHints[p.category] ?? "",
      })
    }
    map.get(p.group)!.variants.push(p)
  }
  return [...map.values()]
})()

export const activeCategories = categories.filter((c) =>
  products.some((p) => p.category === c.id)
)

export function productById(id: string) {
  return products.find((p) => p.id === id)
}

const categoryLabel = new Map(
  [...categories, ...refillCategories].map((c) => [c.id, c.label])
)

function norm(s: string) {
  return s.toLowerCase().normalize("NFKD").replace(/[^\p{L}\p{N}]+/gu, " ").trim()
}

/** Every search term must appear somewhere in the given haystack strings. */
export function matchesQuery(query: string, haystack: string[]) {
  const terms = norm(query).split(" ").filter(Boolean)
  if (terms.length === 0) return true
  const text = norm(haystack.join(" "))
  return terms.every((t) => text.includes(t))
}

export function groupMatches(g: ProductGroup, query: string) {
  return matchesQuery(query, [
    g.groupName,
    g.brand,
    g.spec,
    g.capacity ?? "",
    categoryLabel.get(g.category) ?? "",
    ...g.variants.flatMap((v) => [v.code, finishMeta[v.finish].label]),
  ])
}

export function productMatches(p: Product, query: string) {
  return matchesQuery(query, [
    p.name,
    p.brand,
    p.spec,
    p.code,
    categoryLabel.get(p.category) ?? "",
  ])
}

// ── Refill products ─────────────────────────────────────────────────────────

export const refillProducts = refillsJson.refills as unknown as Product[]

export const activeRefillCategories = refillCategories.filter((c) =>
  refillProducts.some((p) => p.category === c.id)
)

// Delivery frequencies for the refill planner. These are ILLUSTRATIVE only —
// there is no live subscription / auto-delivery offer behind them.
export type Frequency = {
  id: string
  label: string
  every: string
  perMonth: number
}

export const frequencies: Frequency[] = [
  { id: "weekly",      label: "Weekly",        every: "week",     perMonth: 4.33  },
  { id: "fortnightly", label: "Every 2 weeks", every: "2 weeks",  perMonth: 2.17  },
  { id: "monthly",     label: "Monthly",       every: "month",    perMonth: 1     },
  { id: "quarterly",   label: "Quarterly",     every: "3 months", perMonth: 0.333 },
]
