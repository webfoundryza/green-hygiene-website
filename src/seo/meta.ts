/**
 * Search and share information for every page: title, description,
 * canonical URL, share image and structured data (schema.org JSON-LD).
 *
 * Used twice:
 *  - at build time (vite.config.ts) to write a real HTML file per page with
 *    the right <head>, plus sitemap.xml — so search engines and link
 *    previews (WhatsApp, Facebook, LinkedIn) see each page's own details;
 *  - in the browser (RouteMeta.tsx) to update the <head> on navigation.
 *
 * Keep this file free of browser-only code and "@/..." imports: the build
 * config loads it in Node.
 */
import siteJson from "../../content/site.json"
import { categories, compatibilityFor, localImage, productGroups, type ProductGroup } from "../data/products"

/** The live domain. Canonical URLs, sitemap and share links always use it. */
export const SITE_URL = "https://greenhygiene.co.za"
export const SITE_NAME = "Green Hygiene"
const DEFAULT_IMAGE = "/og-image.png"

const company = siteJson.company

export type PageMeta = {
  /** Route path, e.g. "/shop/soap-1100" */
  path: string
  title: string
  description: string
  /** Site-local image path for link previews */
  image: string
  /** Large share card (1200×630) or a square product photo */
  imageKind: "card" | "square"
  /** Keep out of search results (wishlist, not-found) */
  noindex?: boolean
  /** Include in sitemap.xml */
  sitemap?: boolean
  /** Higher = more important in sitemap.xml (0–1) */
  priority?: number
  jsonLd: Record<string, unknown>[]
}

export const absoluteUrl = (path: string) => SITE_URL + (path === "/" ? "/" : path)

// ── Structured data ─────────────────────────────────────────────────────────

const BUSINESS_ID = `${SITE_URL}/#business`

/** The business itself: name, address, phone, hours, services. */
export function businessJsonLd(): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": BUSINESS_ID,
    name: company.name,
    slogan: company.tagline,
    description: `${company.descriptor} Colour coding, chemical deep cleans, pest control, washroom servicing and hygiene product deliveries.`,
    url: `${SITE_URL}/`,
    logo: `${SITE_URL}/brand/logo.png`,
    image: `${SITE_URL}${DEFAULT_IMAGE}`,
    telephone: company.phoneHref.replace(/^tel:/, ""),
    email: company.email,
    priceRange: "R",
    currenciesAccepted: "ZAR",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Unit 11 Protea Place, Prime Park, Printers Way, Montague Gardens",
      addressLocality: "Cape Town",
      addressRegion: "Western Cape",
      postalCode: "7441",
      addressCountry: "ZA",
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "08:00",
        closes: "17:00",
      },
    ],
    areaServed: [
      { "@type": "City", name: "Cape Town" },
      { "@type": "Country", name: "South Africa" },
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Washroom hygiene services",
      itemListElement: siteJson.services.map((s) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: s.title, description: s.blurb },
      })),
    },
    // Only real profile links (the CMS default is Facebook's home page).
    ...(company.facebook && !/facebook\.com\/?$/.test(company.facebook) ? { sameAs: [company.facebook] } : {}),
  }
}

function websiteJsonLd(): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: SITE_NAME,
    url: `${SITE_URL}/`,
    inLanguage: "en-ZA",
    publisher: { "@id": BUSINESS_ID },
  }
}

function breadcrumbJsonLd(items: { name: string; path: string }[]): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: absoluteUrl(it.path),
    })),
  }
}

const plainBrand = (brand: string) => brand.replace(/[™®]/g, "").trim()

function productJsonLd(g: ProductGroup): Record<string, unknown> {
  const path = `/shop/${g.group}`
  const prices = g.variants.map((v) => v.price)
  const images = g.variants.map((v) => localImage(v.image)).filter((s): s is string => !!s)
  const low = Math.min(...prices)
  const high = Math.max(...prices)
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: `${plainBrand(g.brand)} ${g.groupName}`,
    description: g.spec,
    sku: g.variants[0].code,
    url: absoluteUrl(path),
    brand: { "@type": "Brand", name: plainBrand(g.brand) },
    category: categories.find((c) => c.id === g.category)?.label,
    ...(images.length ? { image: images.map((s) => SITE_URL + s) } : {}),
    offers:
      g.variants.length > 1 && low !== high
        ? {
            "@type": "AggregateOffer",
            priceCurrency: "ZAR",
            lowPrice: low.toFixed(2),
            highPrice: high.toFixed(2),
            offerCount: g.variants.length,
            seller: { "@id": BUSINESS_ID },
          }
        : {
            "@type": "Offer",
            priceCurrency: "ZAR",
            price: low.toFixed(2),
            url: absoluteUrl(path),
            seller: { "@id": BUSINESS_ID },
          },
  }
}

// ── Page details ────────────────────────────────────────────────────────────

const rand = (n: number) =>
  "R" + n.toLocaleString("en-ZA", { minimumFractionDigits: 2, maximumFractionDigits: 2 }).replace(/[\u00a0\u202f]/g, " ")

const staticPages: PageMeta[] = [
  {
    path: "/",
    title: "Green Hygiene · Washroom Hygiene Products & Services, Cape Town",
    description:
      "Family-run washroom hygiene company in Cape Town: dispensers, refills, colour coding, deep cleans, pest control and washroom servicing. Free quotes.",
    image: DEFAULT_IMAGE,
    imageKind: "card",
    sitemap: true,
    priority: 1,
    jsonLd: [businessJsonLd(), websiteJsonLd()],
  },
  {
    path: "/services",
    title: "Washroom Hygiene Services in Cape Town · Green Hygiene",
    description:
      "Colour coding, chemical deep cleans, pest control, washroom servicing, deliveries and tailored hygiene programmes for Cape Town businesses. Free quotes.",
    image: DEFAULT_IMAGE,
    imageKind: "card",
    sitemap: true,
    priority: 0.9,
    jsonLd: [breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Services", path: "/services" }])],
  },
  {
    path: "/shop",
    title: "Washroom Dispensers: Soap, Sanitiser & Paper · Green Hygiene",
    description:
      "TICRA™ soap, sanitiser, paper towel and toilet roll dispensers, air fresheners, bins and hand dryers in every finish. Prices incl. VAT, shipped from Cape Town.",
    image: DEFAULT_IMAGE,
    imageKind: "card",
    sitemap: true,
    priority: 0.9,
    jsonLd: [breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Shop", path: "/shop" }])],
  },
  {
    path: "/refills",
    title: "Dispenser Refills & Washroom Consumables · Green Hygiene",
    description:
      "Soap and sanitiser refills, paper towel, toilet paper, air freshener refills, bin liners, urinal care and batteries, matched to your dispensers.",
    image: DEFAULT_IMAGE,
    imageKind: "card",
    sitemap: true,
    priority: 0.9,
    jsonLd: [breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Refills", path: "/refills" }])],
  },
  {
    path: "/about",
    title: "About Green Hygiene · Family-Run Hygiene Company, Cape Town",
    description:
      "Meet the Green Hygiene family, led by director Tammy Dollman. A Cape Town washroom hygiene company built on delivering what we promise. We Mean Business.",
    image: DEFAULT_IMAGE,
    imageKind: "card",
    sitemap: true,
    priority: 0.6,
    jsonLd: [breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "About", path: "/about" }])],
  },
  {
    path: "/contact",
    title: "Contact Us & Request a Free Quote · Green Hygiene Cape Town",
    description: `Call ${company.phone}, WhatsApp or email us, or request a service online. Visit us at Prime Park, Montague Gardens, Cape Town. Open ${company.hours.replace(/,/, "")}.`,
    image: DEFAULT_IMAGE,
    imageKind: "card",
    sitemap: true,
    priority: 0.8,
    jsonLd: [businessJsonLd(), breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Contact", path: "/contact" }])],
  },
  {
    path: "/wishlist",
    title: "Your Wishlist · Green Hygiene",
    description: "Products you've saved for quick reorders.",
    image: DEFAULT_IMAGE,
    imageKind: "card",
    noindex: true,
    jsonLd: [],
  },
]

function productPage(g: ProductGroup): PageMeta {
  const path = `/shop/${g.group}`
  const low = Math.min(...g.variants.map((v) => v.price))
  const finishes = g.variants.length
  const category = categories.find((c) => c.id === g.category)
  const spec = g.spec.replace(/\s*·\s*/g, ", ").replace(/\.?$/, ".")
  const lead = spec.charAt(0).toUpperCase() + spec.slice(1)
  const image = localImage(g.variants[0].image)
  const compat = compatibilityFor(g.group)
  const extra =
    compat.refills.length && compat.batteries.length
      ? "Refills and batteries available."
      : compat.refills.length
        ? "Refills available."
        : "Shipped from Cape Town."
  const price = `${finishes > 1 ? `${finishes} finishes from ${rand(low)}` : rand(low)} incl. VAT.`
  // Google shows about 155–160 characters; drop the last sentence if needed.
  const full = `${lead} ${price} ${extra}`
  const description = full.length <= 160 ? full : `${lead} ${price}`
  return {
    path,
    title: `${plainBrand(g.brand)} ${g.groupName} · Green Hygiene`,
    description,
    image: image ?? DEFAULT_IMAGE,
    imageKind: image ? "square" : "card",
    sitemap: true,
    priority: 0.7,
    jsonLd: [
      productJsonLd(g),
      breadcrumbJsonLd([
        { name: "Home", path: "/" },
        { name: "Shop", path: "/shop" },
        ...(category ? [{ name: category.label, path: `/shop?category=${category.id}` }] : []),
        { name: g.groupName, path },
      ]),
    ],
  }
}

export const notFoundMeta: PageMeta = {
  path: "/404",
  title: "Page not found · Green Hygiene",
  description: "We couldn't find that page. Browse our washroom hygiene products and services instead.",
  image: DEFAULT_IMAGE,
  imageKind: "card",
  noindex: true,
  jsonLd: [],
}

/** Every real page on the site. */
export function allPages(): PageMeta[] {
  return [...staticPages, ...productGroups.map(productPage)]
}

/** Details for a route path (without the base path), or the not-found page. */
export function metaFor(pathname: string): PageMeta {
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, "") : "/"
  const page = staticPages.find((p) => p.path === path)
  if (page) return page
  const m = /^\/shop\/([^/]+)$/.exec(path)
  const group = m && productGroups.find((g) => g.group === m[1])
  return group ? productPage(group) : notFoundMeta
}

// ── <head> markup (build time) ──────────────────────────────────────────────

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;")

/** JSON for a <script> tag: escape "<" so content can never close the tag. */
export const jsonForScript = (data: unknown) => JSON.stringify(data).replace(/</g, "\\u003c")

/**
 * The SEO part of <head> for one page. `noindex` forces a robots noindex,
 * used for the private GitHub Pages preview.
 */
export function headHtml(meta: PageMeta, { noindex = false } = {}): string {
  const url = absoluteUrl(meta.path)
  const image = SITE_URL + meta.image
  const lines = [
    `<title>${esc(meta.title)}</title>`,
    `<meta name="description" content="${esc(meta.description)}" />`,
    meta.noindex || noindex
      ? `<meta name="robots" content="noindex, nofollow" />`
      : `<meta name="robots" content="index, follow, max-image-preview:large" />`,
    meta.path !== "/404" ? `<link rel="canonical" href="${esc(url)}" />` : "",
    `<meta property="og:type" content="${meta.jsonLd.some((j) => j["@type"] === "Product") ? "product" : "website"}" />`,
    `<meta property="og:site_name" content="${SITE_NAME}" />`,
    `<meta property="og:locale" content="en_ZA" />`,
    `<meta property="og:url" content="${esc(url)}" />`,
    `<meta property="og:title" content="${esc(meta.title)}" />`,
    `<meta property="og:description" content="${esc(meta.description)}" />`,
    `<meta property="og:image" content="${esc(image)}" />`,
    meta.imageKind === "card"
      ? `<meta property="og:image:width" content="1200" />\n    <meta property="og:image:height" content="630" />`
      : "",
    `<meta name="twitter:card" content="${meta.imageKind === "card" ? "summary_large_image" : "summary"}" />`,
    `<meta name="twitter:title" content="${esc(meta.title)}" />`,
    `<meta name="twitter:description" content="${esc(meta.description)}" />`,
    `<meta name="twitter:image" content="${esc(image)}" />`,
    ...meta.jsonLd.map((j) => `<script type="application/ld+json" data-seo>${jsonForScript(j)}</script>`),
  ]
  return lines.filter(Boolean).join("\n    ")
}
