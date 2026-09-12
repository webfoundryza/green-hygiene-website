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

// Company + page content live in editable JSON (managed via the /admin CMS).
export const company = siteJson.company

// Delivery & trust points — icon is a string key resolved in TrustBar.
export const trustPoints = siteJson.trustPoints

export type NavItem = { label: string; to: string; hash?: string }

export const nav: NavItem[] = [
  { label: "Services", to: "/", hash: "#services" },
  { label: "Shop", to: "/shop" },
  { label: "Refills", to: "/refills" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/", hash: "#contact" },
]

export type Service = {
  icon: LucideIcon
  title: string
  blurb: string
  accent: "green" | "blue" | "raspberry" | "lime"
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
  accent: s.accent as Service["accent"],
  icon: serviceIcons[s.icon] ?? ShieldCheck,
}))

export const values = siteJson.values
export const stats = siteJson.stats
export const team = siteJson.team
export const clients = siteJson.clients
