import {
  Recycle,
  SprayCan,
  Bug,
  Bath,
  Truck,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react"
import siteJson from "../../content/site.json"

// All copy below lives in content/site.json and is editable in the /admin CMS.
export const company = siteJson.company
export const hero = siteJson.hero
export const landing = siteJson.landing
export const treeLinks = siteJson.treeLinks
export const servicesSection = siteJson.servicesSection
export const liveRefill = siteJson.liveRefill
export const refillPlanner = siteJson.refillPlanner

// Delivery & trust points — icon is a string key resolved in TrustBar.
export const trustPoints = siteJson.trustPoints

export type NavItem = { label: string; to: string; hash?: string }

export const nav: NavItem[] = [
  { label: "Services", to: "/services" },
  { label: "Shop", to: "/shop" },
  { label: "Refills", to: "/refills" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/", hash: "#contact" },
]

export type Accent = "green" | "blue" | "raspberry" | "lime"

export type Service = {
  icon: LucideIcon
  title: string
  blurb: string
  accent: Accent
}

const serviceIcons: Record<string, LucideIcon> = {
  recycle: Recycle,
  spray: SprayCan,
  bug: Bug,
  bath: Bath,
  truck: Truck,
  shield: ShieldCheck,
}

export const services: Service[] = siteJson.services.map((s) => ({
  title: s.title,
  blurb: s.blurb,
  accent: s.accent as Accent,
  icon: serviceIcons[s.icon] ?? ShieldCheck,
}))

/** The delivery service (truck icon), pre-selected from the refill planner. */
export const deliveryServiceTitle = siteJson.services.find((s) => s.icon === "truck")?.title

export const values = siteJson.values
export const stats = siteJson.stats
export const team = siteJson.team
export const clients = siteJson.clients

export const whatsappHref = `https://wa.me/${company.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(
  company.whatsappMessage
)}`

export const mapEmbedSrc = `https://www.google.com/maps?q=${encodeURIComponent(
  company.mapQuery
)}&output=embed`

export const mapLinkHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  company.mapQuery
)}`
