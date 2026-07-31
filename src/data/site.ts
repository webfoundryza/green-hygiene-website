import {
  Recycle,
  SprayCan,
  Bug,
  Bath,
  Truck,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react"

export const company = {
  name: "Green Hygiene",
  tagline: "Making It More Than Clean!",
  punch: "We Mean Business",
  descriptor:
    "A comprehensive washroom hygiene products and services company based in Cape Town.",
  phone: "021 555 4063",
  phoneHref: "tel:+27215554063",
  email: "info@greenhygiene.co.za",
  address:
    "Unit 11 Protea Place, Prime Park, Printers Way, Montague Gardens, Marconi Beam, Cape Town, 7441",
  hours: "Monday – Friday, 08:00 – 17:00",
  facebook: "https://www.facebook.com/",
  // ⚠️ Replace with the real WhatsApp Business number (international format,
  // digits only, no "+"). The landline above can't receive WhatsApp.
  whatsapp: "27215554063",
  whatsappMessage: "Hi Green Hygiene, I'd like to ask about your hygiene products and services.",
}

// Delivery & trust points — shown on the shop and landing pages.
export const trustPoints = [
  {
    icon: "truck",
    title: "Fast local delivery",
    body: "Next-day in Cape Town, 2–3 days nationwide by courier.",
  },
  {
    icon: "receipt",
    title: "Order on account",
    body: "Trade accounts with monthly invoicing for businesses.",
  },
  {
    icon: "shield",
    title: "Secure checkout",
    body: "Pay by card or Instant EFT — no card details stored.",
  },
  {
    icon: "leaf",
    title: "Family-run & local",
    body: "Proudly Cape Town, delivering on every promise.",
  },
] as const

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

export const services: Service[] = [
  {
    icon: Recycle,
    title: "Colour Coding",
    blurb:
      "Colour-coded cleaning systems that stop cross-contamination between washrooms, kitchens and general areas — the simplest way to keep clean spaces clean.",
    accent: "green",
  },
  {
    icon: SprayCan,
    title: "Chemical Deep Cleans",
    blurb:
      "Scheduled deep sanitising of washrooms and high-touch surfaces using professional-grade chemicals that lift grime and kill germs at the source.",
    accent: "blue",
  },
  {
    icon: Bug,
    title: "Pest Control",
    blurb:
      "Discreet, compliant pest management that keeps your premises hygienic, protected and pest-free — without disrupting your day.",
    accent: "raspberry",
  },
  {
    icon: Bath,
    title: "Washroom Servicing",
    blurb:
      "Regular servicing and restocking of dispensers, sanitary units and air care, so every washroom stays fresh, stocked and presentable.",
    accent: "lime",
  },
  {
    icon: Truck,
    title: "Product Deliveries",
    blurb:
      "Reliable delivery of the consumables you depend on — soaps, paper, sanitisers and dispensers — right when you need them.",
    accent: "green",
  },
  {
    icon: ShieldCheck,
    title: "Tailored Programmes",
    blurb:
      "Every site is different. We build a cost-conscious hygiene programme around your premises, your foot traffic and your budget.",
    accent: "blue",
  },
]

export const values = [
  {
    title: "Family-run & reliable",
    body: "Our growth and good name have come from one thing: delivering on what we promise, every single time.",
  },
  {
    title: "Trust & integrity",
    body: "Built on honesty and accountability — the foundations every long-term client relationship is made of.",
  },
  {
    title: "Cherry-picked team",
    body: "Our staff are hand-selected to make sure our promises to you are met with enthusiasm and follow-through.",
  },
  {
    title: "Cost-conscious",
    body: "Tailored solutions that respect your budget without ever compromising on hygiene standards.",
  },
]

export const stats = [
  { value: "100%", label: "Family-owned & run" },
  { value: "5+", label: "Core hygiene services" },
  { value: "9+", label: "Trusted national clients" },
  { value: "Cape Town", label: "Proudly local" },
]

export const team = [
  { name: "Tammy Green", role: "Sales Director" },
  { name: "Ruark Stark", role: "Sales Executive" },
  { name: "Lauren Hall", role: "Operations Manager" },
  { name: "Cheslyn Hall", role: "Customer Care" },
]

export const clients = [
  "Old Mutual",
  "Pick n Pay",
  "Media 24",
  "Pragma",
  "Rialto",
  "Alto",
]
