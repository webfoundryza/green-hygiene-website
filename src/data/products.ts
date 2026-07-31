import {
  Droplets, SprayCan, ScrollText, Hand, Wind,
  Trash2, Zap, Flame, Baby, Package, Leaf,
  type LucideIcon,
} from "lucide-react"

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

const rawProducts: RawProduct[] = [

  // ── SOAP DISPENSERS ────────────────────────────────────────────────────────

  { id: "soap-1100-pure-white",           group: "soap-1100", groupName: "1100ml Auto-Foam Dispenser",             category: "soap", brand: "TICRA™", finish: "pure-white",           code: "FG750412",    price: 1989.64, image: "https://www.nuwkem.co.za/wp-content/uploads/2026/02/Ticra-1100ml-Auto-Foam-Dispenser-side.jpg",                                    capacity: "1100ml", spec: "Touch-free auto-foam · up to 2 750 shots per refill · lifetime warranty.", tag: "Bestseller" },
  { id: "soap-1100-crescent-silver",      group: "soap-1100", groupName: "1100ml Auto-Foam Dispenser",             category: "soap", brand: "TICRA™", finish: "crescent-silver",       code: "SATI14",      price: 2431.35, image: "https://www.nuwkem.co.za/wp-content/uploads/2026/02/Ticra-1100ml-Auto-Foam-Dispenser-Crescent-Silver-2-side-2.jpg",                capacity: "1100ml", spec: "Touch-free auto-foam · up to 2 750 shots per refill · lifetime warranty." },
  { id: "soap-1100-graphite-black",       group: "soap-1100", groupName: "1100ml Auto-Foam Dispenser",             category: "soap", brand: "TICRA™", finish: "graphite-black",        code: "BLA15",       price: 2525.46, image: "https://www.nuwkem.co.za/wp-content/uploads/2026/02/Ticra-1100ml-Auto-Foam-Dispenser-Graphite-Black-2-side-1.jpg",               capacity: "1100ml", spec: "Touch-free auto-foam · up to 2 750 shots per refill · lifetime warranty." },
  { id: "soap-1100-graphite-black-steel", group: "soap-1100", groupName: "1100ml Auto-Foam Dispenser",             category: "soap", brand: "TICRA™", finish: "graphite-black-steel",  code: "PHTIC38",     price: 3687.36, image: "https://www.nuwkem.co.za/wp-content/uploads/2026/02/Ticra-1100ml-Auto-Foam-Dispenser-Graphite-Black-Steel-2-side-1.jpg",          capacity: "1100ml", spec: "Vandal-resistant steel · touch-free auto-foam · lifetime warranty." },
  { id: "soap-1100-velora-stainless",     group: "soap-1100", groupName: "1100ml Auto-Foam Dispenser",             category: "soap", brand: "TICRA™", finish: "velora-stainless",      code: "PHTIC01",     price: 4050.33, image: "https://www.nuwkem.co.za/wp-content/uploads/2026/02/Ticra-1100ml-Auto-Foam-Dispenser-Velora-2-side-1.jpg",                       capacity: "1100ml", spec: "Vandal-resistant stainless steel · touch-free auto-foam · lifetime warranty.", tag: "Premium" },
  { id: "soap-1100-ember-bronze",         group: "soap-1100", groupName: "1100ml Auto-Foam Dispenser",             category: "soap", brand: "TICRA™", finish: "ember-bronze",          code: "PHTIC47",     price: 3800.67, image: "https://www.nuwkem.co.za/wp-content/uploads/2026/02/Ticra-1100ml-Auto-Foam-Dispenser-Ember-Bronze-2-Side-1.jpg",                capacity: "1100ml", spec: "Vandal-resistant ember-bronze steel · touch-free auto-foam · lifetime warranty." },

  { id: "soap-1000-pure-white",       group: "soap-1000", groupName: "1000ml Refillable Liquid Soap Dispenser", category: "soap", brand: "TICRA™", finish: "pure-white",       code: "TIC1101L",     price: 351.45,  image: "https://www.nuwkem.co.za/wp-content/uploads/2026/02/Ticra-1000ml-Refillable-Liquid-Dispenser-Pure-White-Side.jpg.jpeg",                         capacity: "1000ml", spec: "Manual push-pump · refillable · lockable lid · liquid soap or sanitiser." },
  { id: "soap-1000-crescent-silver",  group: "soap-1000", groupName: "1000ml Refillable Liquid Soap Dispenser", category: "soap", brand: "TICRA™", finish: "crescent-silver",  code: "TIC1101L-SAT", price: 731.71,  image: "https://www.nuwkem.co.za/wp-content/uploads/2026/02/Ticra-1000ml-Refillable-Liquid-Dispenser-Crescent-Silver-2-Side-2-e1772790361332.png",  capacity: "1000ml", spec: "Manual push-pump · refillable · lockable lid · liquid soap or sanitiser." },
  { id: "soap-1000-graphite-black",   group: "soap-1000", groupName: "1000ml Refillable Liquid Soap Dispenser", category: "soap", brand: "TICRA™", finish: "graphite-black",   code: "TIC1101L-BLK", price: 747.07,  image: "https://www.nuwkem.co.za/wp-content/uploads/2026/02/Ticra-1000ml-Refillable-Liquid-Dispenser-Graphite-Black-2-Side.png",                       capacity: "1000ml", spec: "Manual push-pump · refillable · lockable lid · liquid soap or sanitiser." },
  { id: "soap-1000-velora-stainless", group: "soap-1000", groupName: "1000ml Refillable Liquid Soap Dispenser", category: "soap", brand: "TICRA™", finish: "velora-stainless", code: "TIC1101L-S/S", price: 1530.64, image: "https://www.nuwkem.co.za/wp-content/uploads/2026/02/1000ml-Ticra-Manual-Refillable-Dispenser-SSteel.jpg",                                     capacity: "1000ml", spec: "Vandal-resistant stainless steel · manual push-pump · refillable.", tag: "Premium" },

  { id: "soap-800-pure-white",           group: "soap-800", groupName: "800ml Foam Soap Dispenser", category: "soap", brand: "TICRA™", finish: "pure-white",           code: "FG450013", price: 624.16,  image: "https://www.nuwkem.co.za/wp-content/uploads/2026/02/Ticra-800ml-Foam-Soap-Dispenser-side.jpg",                        capacity: "800ml", spec: "Manual push-pump foam · lockable · wall-mount · up to 2 000 shots." },
  { id: "soap-800-crescent-silver",      group: "soap-800", groupName: "800ml Foam Soap Dispenser", category: "soap", brand: "TICRA™", finish: "crescent-silver",       code: "SATI15",   price: 1048.59, image: "https://www.nuwkem.co.za/wp-content/uploads/2026/02/Ticra-800ml-Foam-Soap-Dispenser-Crescent-Silver-2-Side-2.jpg", capacity: "800ml", spec: "Manual push-pump foam · lockable · wall-mount · up to 2 000 shots." },
  { id: "soap-800-graphite-black",       group: "soap-800", groupName: "800ml Foam Soap Dispenser", category: "soap", brand: "TICRA™", finish: "graphite-black",        code: "BLA11",    price: 1173.43, image: "https://www.nuwkem.co.za/wp-content/uploads/2026/02/Ticra-800ml-Foam-Soap-Dispenser-Graphite-Black-2-Side-1.jpg", capacity: "800ml", spec: "Manual push-pump foam · lockable · wall-mount · up to 2 000 shots." },
  { id: "soap-800-graphite-black-steel", group: "soap-800", groupName: "800ml Foam Soap Dispenser", category: "soap", brand: "TICRA™", finish: "graphite-black-steel",  code: "PHTIC35",  price: 1240.64, image: "https://www.nuwkem.co.za/wp-content/uploads/2026/02/graphite-steel-800ml-foam-soap-dispenser_side.jpg",            capacity: "800ml", spec: "Vandal-resistant steel · push-pump foam · lockable · up to 2 000 shots." },
  { id: "soap-800-velora-stainless",     group: "soap-800", groupName: "800ml Foam Soap Dispenser", category: "soap", brand: "TICRA™", finish: "velora-stainless",      code: "PHTIC22",  price: 2006.92, image: "https://www.nuwkem.co.za/wp-content/uploads/2026/02/Velora-steel-800ml-foam-soap-dispenser_side.jpg",               capacity: "800ml", spec: "Vandal-resistant stainless steel · push-pump foam · lockable.", tag: "Premium" },
  { id: "soap-800-ember-bronze",         group: "soap-800", groupName: "800ml Foam Soap Dispenser", category: "soap", brand: "TICRA™", finish: "ember-bronze",          code: "PHTIC51",  price: 1386.6,  image: "https://www.nuwkem.co.za/wp-content/uploads/2026/02/Ember-bronze-steel-800ml-foam-soap-dispenser_side2.jpg",        capacity: "800ml", spec: "Vandal-resistant ember-bronze steel · push-pump foam · lockable." },

  { id: "soap-850-pure-white",      group: "soap-850", groupName: "850ml Auto Refillable Dispenser", category: "soap", brand: "TICRA™", finish: "pure-white",      code: "TICNK01", price: 1087,    image: "https://www.nuwkem.co.za/wp-content/uploads/2026/02/Ticra-850ml-Auto-Refillable-Dispenser-Pure-White-2-Side-2.jpg",        capacity: "850ml", spec: "Touch-free auto sensor · sealed cartridge · soap or sanitiser · lifetime warranty." },
  { id: "soap-850-crescent-silver", group: "soap-850", groupName: "850ml Auto Refillable Dispenser", category: "soap", brand: "TICRA™", finish: "crescent-silver", code: "TICNK4",  price: 1805.27, image: "https://www.nuwkem.co.za/wp-content/uploads/2026/02/Ticra-850ml-Auto-Refillable-Dispenser-Crescent-Silver-2-Front-2.jpg", capacity: "850ml", spec: "Touch-free auto sensor · sealed cartridge · soap or sanitiser · lifetime warranty." },
  { id: "soap-850-graphite-black",  group: "soap-850", groupName: "850ml Auto Refillable Dispenser", category: "soap", brand: "TICRA™", finish: "graphite-black",  code: "TICNK3",  price: 1903.22, image: "https://www.nuwkem.co.za/wp-content/uploads/2026/02/Ticra-850ml-Auto-Refillable-Dispenser-Graphite-Black-2-Front-2.jpg",  capacity: "850ml", spec: "Touch-free auto sensor · sealed cartridge · soap or sanitiser · lifetime warranty." },

  // ── SANITISER DISPENSERS ───────────────────────────────────────────────────

  { id: "sanitiser-500-pure-white",      group: "sanitiser-500", groupName: "500ml Flex Manual Dispenser", category: "sanitiser", brand: "TICRA™", finish: "pure-white",      code: "1787150", price: 362.97, image: "https://www.nuwkem.co.za/wp-content/uploads/2026/02/Ticra-500ml-Flex-Manual-Dispenser-side.jpg",                     capacity: "500ml", spec: "Manual push-pump · flexible for soap or sanitiser · lockable." },
  { id: "sanitiser-500-crescent-silver", group: "sanitiser-500", groupName: "500ml Flex Manual Dispenser", category: "sanitiser", brand: "TICRA™", finish: "crescent-silver", code: "SATI08",  price: 716.35, image: "https://www.nuwkem.co.za/wp-content/uploads/2026/02/Ticra-500ml-Flex-Dispenser-Crescent-Silver-2-side-1.jpg",      capacity: "500ml", spec: "Manual push-pump · flexible for soap or sanitiser · lockable." },
  { id: "sanitiser-500-graphite-black",  group: "sanitiser-500", groupName: "500ml Flex Manual Dispenser", category: "sanitiser", brand: "TICRA™", finish: "graphite-black",  code: "BLA14",   price: 831.58, image: "https://www.nuwkem.co.za/wp-content/uploads/2026/02/Ticra-500ml-Flex-Manual-Dispenser-Graphite-Black-2-side-1.jpg", capacity: "500ml", spec: "Manual push-pump · flexible for soap or sanitiser · lockable." },

  { id: "sanitiser-400-pure-white",           group: "sanitiser-400", groupName: "400ml Manual Spray Dispenser", category: "sanitiser", brand: "TICRA™", finish: "pure-white",           code: "RSZ5607",  price: 505.09,  image: "https://www.nuwkem.co.za/wp-content/uploads/2026/02/Ticra-400ml-Manual-Spray-Dispenser-side.jpg",                           capacity: "400ml", spec: "Manual spray trigger · wall-mount · lockable." },
  { id: "sanitiser-400-crescent-silver",      group: "sanitiser-400", groupName: "400ml Manual Spray Dispenser", category: "sanitiser", brand: "TICRA™", finish: "crescent-silver",       code: "SATI05",   price: 923.76,  image: "https://www.nuwkem.co.za/wp-content/uploads/2026/02/Ticra-400ml-Spray-Sanitiser-Dispenser-Crescent-Silver-2-side-2.jpg", capacity: "400ml", spec: "Manual spray trigger · wall-mount · lockable." },
  { id: "sanitiser-400-graphite-black",       group: "sanitiser-400", groupName: "400ml Manual Spray Dispenser", category: "sanitiser", brand: "TICRA™", finish: "graphite-black",        code: "BLA06",    price: 1044.75, image: "https://www.nuwkem.co.za/wp-content/uploads/2026/02/Ticra-400ml-Manual-Spray-Dispenser-Graphite-Black-2-side-1.jpg",        capacity: "400ml", spec: "Manual spray trigger · wall-mount · lockable." },
  { id: "sanitiser-400-graphite-black-steel", group: "sanitiser-400", groupName: "400ml Manual Spray Dispenser", category: "sanitiser", brand: "TICRA™", finish: "graphite-black-steel",  code: "PHTIC36",  price: 1238.72, image: "https://www.nuwkem.co.za/wp-content/uploads/2026/02/Ticra-400ml-Manual-Spray-Dispenser-Graphite-Black-Steel-2.jpg",        capacity: "400ml", spec: "Vandal-resistant steel · manual spray · lockable." },
  { id: "sanitiser-400-velora-stainless",     group: "sanitiser-400", groupName: "400ml Manual Spray Dispenser", category: "sanitiser", brand: "TICRA™", finish: "velora-stainless",      code: "PHTIC26",  price: 1772.62, image: "https://www.nuwkem.co.za/wp-content/uploads/2026/02/Ticra-400ml-Seat-and-Handle-Dispenser-Velora-Stainless-Steel.jpg",     capacity: "400ml", spec: "Vandal-resistant stainless steel · manual spray · lockable.", tag: "Premium" },

  { id: "sanitiser-1000-spray-pure-white",       group: "sanitiser-1000-spray", groupName: "1000ml Refillable Spray Dispenser", category: "sanitiser", brand: "TICRA™", finish: "pure-white",       code: "TIC1103S",     price: 351.45,  image: "https://www.nuwkem.co.za/wp-content/uploads/2026/02/Ticra-1000ml-Refillable-Liquid-Dispenser-Pure-White-Side.jpg-1.jpeg", capacity: "1000ml", spec: "Manual refillable spray · large capacity · lockable lid." },
  { id: "sanitiser-1000-spray-crescent-silver",  group: "sanitiser-1000-spray", groupName: "1000ml Refillable Spray Dispenser", category: "sanitiser", brand: "TICRA™", finish: "crescent-silver",  code: "TIC1103S-SAT", price: 731.71,  image: "https://www.nuwkem.co.za/wp-content/uploads/2026/02/Ticra-1000ml-Refillable-Liquid-Dispenser-Crescent-Silver-2-Side-2.jpg", capacity: "1000ml", spec: "Manual refillable spray · large capacity · lockable lid." },
  { id: "sanitiser-1000-spray-graphite-black",   group: "sanitiser-1000-spray", groupName: "1000ml Refillable Spray Dispenser", category: "sanitiser", brand: "TICRA™", finish: "graphite-black",   code: "TIC1103S-BLK", price: 747.07,  image: "https://www.nuwkem.co.za/wp-content/uploads/2026/02/Ticra-1000ml-Refillable-Liquid-Dispenser-Graphite-Black-2-Side-1.jpg",  capacity: "1000ml", spec: "Manual refillable spray · large capacity · lockable lid." },
  { id: "sanitiser-1000-spray-velora-stainless", group: "sanitiser-1000-spray", groupName: "1000ml Refillable Spray Dispenser", category: "sanitiser", brand: "TICRA™", finish: "velora-stainless", code: "TIC1103S-S/S", price: 1530.64, image: "https://www.nuwkem.co.za/wp-content/uploads/2026/02/1000ml-Ticra-Manual-Refillable-Dispenser-SSteel-1.jpg",                 capacity: "1000ml", spec: "Vandal-resistant stainless steel · refillable spray · lockable lid.", tag: "Premium" },

  // Urinal Auto Cleaner Dispenser (6 finishes)
  { id: "urinal-pure-white",           group: "urinal-auto", groupName: "Urinal Auto Cleaner Dispenser", category: "sanitiser", brand: "TICRA™", finish: "pure-white",           code: "1818075",  price: 1582.49, image: "https://www.nuwkem.co.za/wp-content/uploads/2026/02/Ticra-Urinal-Auto-Cleaner-Dispenser-side.jpg",                          spec: "Automatic timed release · mounts inside urinal · programmable dosing · battery-powered." },
  { id: "urinal-crescent-silver",      group: "urinal-auto", groupName: "Urinal Auto Cleaner Dispenser", category: "sanitiser", brand: "TICRA™", finish: "crescent-silver",       code: "SATI01",   price: 2005,    image: "https://www.nuwkem.co.za/wp-content/uploads/2026/02/Ticra-Urinal-Auto-Cleaner-Dispenser-Crescent-Silver-2-Side-2.jpg",       spec: "Automatic timed release · mounts inside urinal · programmable dosing · battery-powered." },
  { id: "urinal-graphite-black",       group: "urinal-auto", groupName: "Urinal Auto Cleaner Dispenser", category: "sanitiser", brand: "TICRA™", finish: "graphite-black",        code: "BLA16",    price: 2122.15, image: "https://www.nuwkem.co.za/wp-content/uploads/2026/02/Ticra-Urinal-and-Toilet-Auto-Cleaner-Dispenser-Graphite-Black-2-Side.jpg", spec: "Automatic timed release · mounts inside urinal · programmable dosing · battery-powered." },
  { id: "urinal-velora-stainless",     group: "urinal-auto", groupName: "Urinal Auto Cleaner Dispenser", category: "sanitiser", brand: "TICRA™", finish: "velora-stainless",      code: "PHTIC03",  price: 2744.39, image: "https://www.nuwkem.co.za/wp-content/uploads/2026/02/Ticra-Urinal-Auto-Cleaner-Velora-stainless-steel-2.jpg",                spec: "Vandal-resistant stainless steel · automatic timed release · programmable dosing.", tag: "Premium" },
  { id: "urinal-graphite-black-steel", group: "urinal-auto", groupName: "Urinal Auto Cleaner Dispenser", category: "sanitiser", brand: "TICRA™", finish: "graphite-black-steel",  code: "PHTIC39",  price: 2832.74, image: "https://www.nuwkem.co.za/wp-content/uploads/2026/02/Ticra-Urinal-Auto-Cleaner-Dispenser-Graphite-Black-Steel-2-Sid-1.jpg",  spec: "Vandal-resistant steel · automatic timed release · programmable dosing." },
  { id: "urinal-ember-bronze",         group: "urinal-auto", groupName: "Urinal Auto Cleaner Dispenser", category: "sanitiser", brand: "TICRA™", finish: "ember-bronze",          code: "PHTIC52",  price: 2942.21, image: "https://www.nuwkem.co.za/wp-content/uploads/2026/02/Ticra-Urinal-Auto-Cleaner-Dispenser-Ember-Bronze-2-Side-1.jpg",       spec: "Vandal-resistant ember-bronze steel · automatic timed release · programmable dosing." },

  // Hand Sanitiser Stand (2 finishes)
  { id: "sanitiser-stand-white", group: "sanitiser-stand", groupName: "Hand Sanitiser Stand", category: "sanitiser", brand: "TICRA™", finish: "pure-white-mild-steel", code: "PH44", price: 1497.99, image: "https://www.nuwkem.co.za/wp-content/uploads/2026/02/Ticra-Auto-Hand-Sanitiser-Stand-White-2.jpg", spec: "Floor-standing auto dispenser · touch-free sensor · suitable for 500ml Flex unit · steel frame." },
  { id: "sanitiser-stand-black", group: "sanitiser-stand", groupName: "Hand Sanitiser Stand", category: "sanitiser", brand: "TICRA™", finish: "graphite-black-steel",  code: "PH46", price: 1497.99, image: "https://www.nuwkem.co.za/wp-content/uploads/2026/02/Automatic-Dispenser-Stand-Black.jpg",           spec: "Floor-standing auto dispenser · touch-free sensor · suitable for 500ml Flex unit · steel frame." },

  // ── PAPER TOWEL DISPENSERS ─────────────────────────────────────────────────

  { id: "paper-towel-folded-pure-white",           group: "paper-towel-folded", groupName: "Folded Paper Towel Dispenser",      category: "paper-towel", brand: "TICRA™", finish: "pure-white",           code: "TIC1104",     price: 518.53,  image: "https://www.nuwkem.co.za/wp-content/uploads/2026/02/Ticra-Folded-Paper-Towel-Dispenser-Pure-White-2-Side.jpg",              spec: "Fits Z-fold & C-fold paper · lockable · transparent window · wall-mount." },
  { id: "paper-towel-folded-crescent-silver",      group: "paper-towel-folded", groupName: "Folded Paper Towel Dispenser",      category: "paper-towel", brand: "TICRA™", finish: "crescent-silver",       code: "TIC1104-SAT", price: 866.15,  image: "https://www.nuwkem.co.za/wp-content/uploads/2026/02/Ticra-Folded-Paper-Towel-Dispenser-Crescent-Silver-2-Side-2.jpg",        spec: "Fits Z-fold & C-fold paper · lockable · transparent window · wall-mount." },
  { id: "paper-towel-folded-graphite-black",       group: "paper-towel-folded", groupName: "Folded Paper Towel Dispenser",      category: "paper-towel", brand: "TICRA™", finish: "graphite-black",        code: "TIC1104-BLK", price: 883.43,  image: "https://www.nuwkem.co.za/wp-content/uploads/2026/02/Ticra-Folded-Paper-Towel-Dispenser-Graphite-Black-2-Side.jpg",            spec: "Fits Z-fold & C-fold paper · lockable · transparent window · wall-mount." },
  { id: "paper-towel-folded-graphite-black-steel", group: "paper-towel-folded", groupName: "Folded Paper Towel Dispenser",      category: "paper-towel", brand: "TICRA™", finish: "graphite-black-steel",  code: "BLA03",       price: 1267.53, image: "https://www.nuwkem.co.za/wp-content/uploads/2026/02/Ticra-Folded-Paper-Towel-Dispenser-Graphite-Black-Steel-2-Side.jpg",     spec: "Vandal-resistant steel · fits Z-fold & C-fold paper · lockable · wall-mount." },
  { id: "paper-towel-folded-velora-stainless",     group: "paper-towel-folded", groupName: "Folded Paper Towel Dispenser",      category: "paper-towel", brand: "TICRA™", finish: "velora-stainless",      code: "PH18",        price: 1563.29, image: "https://www.nuwkem.co.za/wp-content/uploads/2026/02/Ticra-Folded-Paper-Towel-Dispenser-Velora-Stainless-Steel-2-Side.jpg",   spec: "Vandal-resistant stainless steel · fits Z-fold & C-fold paper · lockable.", tag: "Premium" },
  { id: "paper-towel-folded-ember-bronze",         group: "paper-towel-folded", groupName: "Folded Paper Towel Dispenser",      category: "paper-towel", brand: "TICRA™", finish: "ember-bronze",          code: "PHTIC59",     price: 1449.98, image: "https://www.nuwkem.co.za/wp-content/uploads/2026/02/Ticra-Folded-Paper-towel-Dispenser-Ember-bronze-2.jpg",                 spec: "Vandal-resistant ember-bronze steel · fits Z-fold & C-fold paper · lockable." },

  { id: "paper-towel-autocut-pure-white",           group: "paper-towel-autocut", groupName: "Mini Autocut Paper Towel Dispenser", category: "paper-towel", brand: "TICRA™", finish: "pure-white",           code: "NTD020217", price: 1728.45, image: "https://www.nuwkem.co.za/wp-content/uploads/2026/02/Ticra-Mini-AutoCut-Paper-Towel-Dispenser-Pure-White-side1.jpg",               spec: "Manual autocut · single-sheet dispensing · reduces waste · wall-mount." },
  { id: "paper-towel-autocut-crescent-silver",      group: "paper-towel-autocut", groupName: "Mini Autocut Paper Towel Dispenser", category: "paper-towel", brand: "TICRA™", finish: "crescent-silver",       code: "SATI06",    price: 2646.45, image: "https://www.nuwkem.co.za/wp-content/uploads/2026/02/Ticra-Mini-AutoCut-Paper-Towel-Dispenser-Crescent-Silver-side.jpg",          spec: "Manual autocut · single-sheet dispensing · reduces waste · wall-mount." },
  { id: "paper-towel-autocut-graphite-black",       group: "paper-towel-autocut", groupName: "Mini Autocut Paper Towel Dispenser", category: "paper-towel", brand: "TICRA™", finish: "graphite-black",        code: "BLA01",     price: 2652.21, image: "https://www.nuwkem.co.za/wp-content/uploads/2026/02/Ticra-Mini-AutoCut-Paper-Towel-Dispenser-Graphite-Black-side.jpg",           spec: "Manual autocut · single-sheet dispensing · reduces waste · wall-mount." },
  { id: "paper-towel-autocut-graphite-black-steel", group: "paper-towel-autocut", groupName: "Mini Autocut Paper Towel Dispenser", category: "paper-towel", brand: "TICRA™", finish: "graphite-black-steel",  code: "PHTIC30",   price: 3163.06, image: "https://www.nuwkem.co.za/wp-content/uploads/2026/02/Ticra-Manual-Autocut-Paper-Towel-Dispenser-Graphite-Black-Steel-2-Side-1.jpg", spec: "Vandal-resistant steel · manual autocut · single-sheet dispensing." },
  { id: "paper-towel-autocut-velora-stainless",     group: "paper-towel-autocut", groupName: "Mini Autocut Paper Towel Dispenser", category: "paper-towel", brand: "TICRA™", finish: "velora-stainless",      code: "PHTIC04",   price: 4357.61, image: "https://www.nuwkem.co.za/wp-content/uploads/2026/02/Ticra-Manual-Autocut-Paper-Towel-Dispenser-Velora-Stainless-Steel-2-Side-1.jpg",spec: "Vandal-resistant stainless steel · manual autocut · single-sheet dispensing.", tag: "Premium" },
  { id: "paper-towel-autocut-ember-bronze",         group: "paper-towel-autocut", groupName: "Mini Autocut Paper Towel Dispenser", category: "paper-towel", brand: "TICRA™", finish: "ember-bronze",          code: "PHTIC56",   price: 3729.61, image: "https://www.nuwkem.co.za/wp-content/uploads/2026/02/Ticra-Slimline-Manual-Autocut-Paper-Towel-Dispenser-Ember-Bronze-2.jpg",      spec: "Vandal-resistant ember-bronze steel · manual autocut · single-sheet dispensing." },

  { id: "paper-towel-sensor-pure-white",           group: "paper-towel-sensor", groupName: "Mini Sensor Paper Towel Dispenser", category: "paper-towel", brand: "TICRA™", finish: "pure-white",           code: "NTD023417", price: 2707.91, image: "https://www.nuwkem.co.za/wp-content/uploads/2026/02/Ticra-Mini-Sensor-Paper-Towel-Dispenser-Pure-White-2-Side-1.jpg",              spec: "Touch-free sensor · auto-cut · one sheet at a time · reduces waste.", tag: "Touch-free" },
  { id: "paper-towel-sensor-crescent-silver",      group: "paper-towel-sensor", groupName: "Mini Sensor Paper Towel Dispenser", category: "paper-towel", brand: "TICRA™", finish: "crescent-silver",       code: "SATI27",    price: 3399.29, image: "https://www.nuwkem.co.za/wp-content/uploads/2026/02/Ticra-Mini-Sensor-Paper-Towel-Dispenser-Crescent-Silver-2-Side-2.jpg",          spec: "Touch-free sensor · auto-cut · one sheet at a time · reduces waste." },
  { id: "paper-towel-sensor-graphite-black",       group: "paper-towel-sensor", groupName: "Mini Sensor Paper Towel Dispenser", category: "paper-towel", brand: "TICRA™", finish: "graphite-black",        code: "BLA02",     price: 3309.02, image: "https://www.nuwkem.co.za/wp-content/uploads/2026/02/Graphite-Black-Plastic-Mini-Sensor.jpg",                                          spec: "Touch-free sensor · auto-cut · one sheet at a time · reduces waste." },
  { id: "paper-towel-sensor-graphite-black-steel", group: "paper-towel-sensor", groupName: "Mini Sensor Paper Towel Dispenser", category: "paper-towel", brand: "TICRA™", finish: "graphite-black-steel",  code: "PHTIC31",   price: 3610.54, image: "https://www.nuwkem.co.za/wp-content/uploads/2026/02/Ticra-Mini-Sensor-Paper-Towel-Dispenser-Graphite-Black-Steel-2-Side-1.jpg",     spec: "Vandal-resistant steel · touch-free sensor · auto-cut." },
  { id: "paper-towel-sensor-velora-stainless",     group: "paper-towel-sensor", groupName: "Mini Sensor Paper Towel Dispenser", category: "paper-towel", brand: "TICRA™", finish: "velora-stainless",      code: "PHTIC25",   price: 5139.26, image: "https://www.nuwkem.co.za/wp-content/uploads/2026/02/Ticra-Mini-Sensor-Paper-Towel-Dispenser-Velora-Stainless-Steel-2-Side-1.jpg",  spec: "Vandal-resistant stainless steel · touch-free sensor · auto-cut.", tag: "Premium" },
  { id: "paper-towel-sensor-ember-bronze",         group: "paper-towel-sensor", groupName: "Mini Sensor Paper Towel Dispenser", category: "paper-towel", brand: "TICRA™", finish: "ember-bronze",          code: "PHTIC55",   price: 4696.39, image: "https://www.nuwkem.co.za/wp-content/uploads/2026/02/Ticra-Mini-Sensor-Ember-Bronze-2-Side.jpg",                                      spec: "Vandal-resistant ember-bronze steel · touch-free sensor · auto-cut." },

  // ── TOILET ROLL HOLDERS ────────────────────────────────────────────────────

  { id: "tr-decca-pure-white",            group: "tr-decca", groupName: "Decca Toilet Roll Holder", category: "toilet-roll", brand: "TICRA™", finish: "pure-white",            code: "TIC1105",     price: 545.42,  image: "https://www.nuwkem.co.za/wp-content/uploads/2026/02/Ticra-Decca-Toilet-Roll-Holder-Pure-White-2-Side.jpg",              spec: "Single or twin roll · plastic body · lockable cover · wall-mount." },
  { id: "tr-decca-crescent-silver",       group: "tr-decca", groupName: "Decca Toilet Roll Holder", category: "toilet-roll", brand: "TICRA™", finish: "crescent-silver",        code: "TIC1105-SAT", price: 783.56,  image: "https://www.nuwkem.co.za/wp-content/uploads/2026/02/Ticra-Decca-Toilet-Roll-Holder-Crescent-Silver-2-Side-2.jpg",      spec: "Single or twin roll · plastic body · lockable cover · wall-mount." },
  { id: "tr-decca-graphite-black",        group: "tr-decca", groupName: "Decca Toilet Roll Holder", category: "toilet-roll", brand: "TICRA™", finish: "graphite-black",         code: "TIC1105-BLK", price: 802.77,  image: "https://www.nuwkem.co.za/wp-content/uploads/2026/02/Ticra-Decca-Toilet-Roll-Holder-Graphite-Black-2-Side-1.jpg",      spec: "Single or twin roll · plastic body · lockable cover · wall-mount." },
  { id: "tr-decca-pure-white-mild-steel", group: "tr-decca", groupName: "Decca Toilet Roll Holder", category: "toilet-roll", brand: "TICRA™", finish: "pure-white-mild-steel",  code: "PH10",        price: 1597.86, image: "https://www.nuwkem.co.za/wp-content/uploads/2026/02/Ticra-Decca-Toilet-Roll-Holder-Pure-White-Steel-2-Side-1.jpg",   spec: "Single or twin roll · vandal-resistant mild steel · lockable cover." },
  { id: "tr-decca-graphite-black-steel",  group: "tr-decca", groupName: "Decca Toilet Roll Holder", category: "toilet-roll", brand: "TICRA™", finish: "graphite-black-steel",   code: "PHTIC43",     price: 1140.8,  image: "https://www.nuwkem.co.za/wp-content/uploads/2026/02/Ticra-Decca-Toilet-Roll-Holder-Graphite-black-steel-2.jpg",       spec: "Single or twin roll · vandal-resistant steel · lockable cover." },
  { id: "tr-decca-velora-stainless",      group: "tr-decca", groupName: "Decca Toilet Roll Holder", category: "toilet-roll", brand: "TICRA™", finish: "velora-stainless",       code: "PH09",        price: 2149.04, image: "https://www.nuwkem.co.za/wp-content/uploads/2026/02/Ticra-Decca-Toilet-Roll-Holder-Velora-Stainless-Steel-1-Side.jpg", spec: "Single or twin roll · vandal-resistant stainless steel · lockable cover.", tag: "Premium" },

  { id: "tr-2-pure-white-mild-steel",  group: "tr-2", groupName: "Toilet Roll Holder 2", category: "toilet-roll", brand: "TICRA™", finish: "pure-white-mild-steel",  code: "PHTIC12", price: 599.2,   image: "https://www.nuwkem.co.za/wp-content/uploads/2026/02/Ticra-Toilet-Roll-Holder-2-Pure-White-2-Side.jpg",            spec: "Double-roll capacity · mild steel · lockable · vandal-resistant." },
  { id: "tr-2-crescent-silver-steel",  group: "tr-2", groupName: "Toilet Roll Holder 2", category: "toilet-roll", brand: "TICRA™", finish: "crescent-silver-steel",  code: "SATI32",  price: 1010.18, image: "https://www.nuwkem.co.za/wp-content/uploads/2026/02/Ticra-Toilet-Roll-Holder-2-Crescent-Silver-2-Side.jpg",        spec: "Double-roll capacity · mild steel · lockable · vandal-resistant." },
  { id: "tr-2-velora-stainless",       group: "tr-2", groupName: "Toilet Roll Holder 2", category: "toilet-roll", brand: "TICRA™", finish: "velora-stainless",        code: "PHTIC07", price: 983.3,   image: "https://www.nuwkem.co.za/wp-content/uploads/2026/02/Ticra-Toilet-Roll-Holder-2-Velora-Stainless-Steel-2-Side.jpg",  spec: "Double-roll capacity · stainless steel · lockable · vandal-resistant.", tag: "Premium" },
  { id: "tr-2-graphite-black-steel",   group: "tr-2", groupName: "Toilet Roll Holder 2", category: "toilet-roll", brand: "TICRA™", finish: "graphite-black-steel",    code: "BLA04",   price: 1019.79, image: "https://www.nuwkem.co.za/wp-content/uploads/2026/02/Ticra-Toilet-Roll-Holder-2-Graphite-Black-Steel-2-Side.jpg",     spec: "Double-roll capacity · steel · lockable · vandal-resistant." },
  { id: "tr-2-ember-bronze",           group: "tr-2", groupName: "Toilet Roll Holder 2", category: "toilet-roll", brand: "TICRA™", finish: "ember-bronze",            code: "PHTIC50", price: 1146.54, image: "https://www.nuwkem.co.za/wp-content/uploads/2026/02/Ticra-Toilet-Roll-Holder-2-ember-bronze.jpg",                    spec: "Double-roll capacity · ember-bronze steel · lockable · vandal-resistant." },

  { id: "tr-3-pure-white-mild-steel",  group: "tr-3", groupName: "Toilet Roll Holder 3", category: "toilet-roll", brand: "TICRA™", finish: "pure-white-mild-steel",  code: "PHTIC11", price: 697.14,  image: "https://www.nuwkem.co.za/wp-content/uploads/2026/02/Ticra-Toilet-Roll-Holder-3-Pure-White-2-Side.jpg",             spec: "Triple-roll capacity · mild steel · lockable · vandal-resistant." },
  { id: "tr-3-crescent-silver-steel",  group: "tr-3", groupName: "Toilet Roll Holder 3", category: "toilet-roll", brand: "TICRA™", finish: "crescent-silver-steel",  code: "SATI21",  price: 1060.12, image: "https://www.nuwkem.co.za/wp-content/uploads/2026/02/Ticra-Toilet-Roll-Holder-3-Crescent-Silver-2-Front.jpg",       spec: "Triple-roll capacity · mild steel · lockable · vandal-resistant." },
  { id: "tr-3-velora-stainless",       group: "tr-3", groupName: "Toilet Roll Holder 3", category: "toilet-roll", brand: "TICRA™", finish: "velora-stainless",        code: "PHTIC08", price: 1294.42, image: "https://www.nuwkem.co.za/wp-content/uploads/2026/02/Ticra-Toilet-Roll-Holder-3-Velora-Stainless-Steel-2-Side.jpg",  spec: "Triple-roll capacity · stainless steel · lockable · vandal-resistant.", tag: "Premium" },
  { id: "tr-3-graphite-black-steel",   group: "tr-3", groupName: "Toilet Roll Holder 3", category: "toilet-roll", brand: "TICRA™", finish: "graphite-black-steel",    code: "BLA05",   price: 1119.65, image: "https://www.nuwkem.co.za/wp-content/uploads/2026/02/Ticra-Toilet-Roll-Holder-3-Graphite-Black-Steel-2-Side.jpg",     spec: "Triple-roll capacity · steel · lockable · vandal-resistant." },
  { id: "tr-3-ember-bronze",           group: "tr-3", groupName: "Toilet Roll Holder 3", category: "toilet-roll", brand: "TICRA™", finish: "ember-bronze",            code: "PHTIC49", price: 1313.62, image: "https://www.nuwkem.co.za/wp-content/uploads/2026/02/Ticra-Toilet-Roll-Holder-3-ember-Bronze-2.jpg",                  spec: "Triple-roll capacity · ember-bronze steel · lockable · vandal-resistant." },

  { id: "tr-university-white-steel",     group: "tr-university", groupName: "University Padlocked TR3", category: "toilet-roll", brand: "TICRA™", finish: "pure-white-mild-steel", code: "PH31", price: 1023.63, image: "https://www.nuwkem.co.za/wp-content/uploads/2026/02/Ticra-University-Padlocked-TR3s-Pure-White-Padlock-Side.jpg.jpeg",         spec: "Triple-roll · padlocked steel · high-traffic environments · wall-mount.", tag: "Vandal-proof" },
  { id: "tr-university-velora",          group: "tr-university", groupName: "University Padlocked TR3", category: "toilet-roll", brand: "TICRA™", finish: "velora-stainless",      code: "PH30", price: 1561.37, image: "https://www.nuwkem.co.za/wp-content/uploads/2026/02/Ticra-University-Padlocked-TR3s-Velora-Stainless-Steel-Padlock-Side.jpg.jpeg", spec: "Triple-roll · padlocked stainless steel · high-traffic environments · wall-mount." },

  { id: "tr-vr5-white-steel", group: "tr-vr5", groupName: "Vandal Resistant Roll Holder 5", category: "toilet-roll", brand: "TICRA™", finish: "pure-white-mild-steel", code: "PH06", price: 1232.96, image: "https://www.nuwkem.co.za/wp-content/uploads/2026/02/Vandal-Resistant-Toilet-Roll-Holder-5-Pure-White-Steel-2-Side-1.jpg",             spec: "High-security steel · jumbo roll · padlock compatible.", tag: "Vandal-proof" },
  { id: "tr-vr5-velora",      group: "tr-vr5", groupName: "Vandal Resistant Roll Holder 5", category: "toilet-roll", brand: "TICRA™", finish: "velora-stainless",      code: "PH05", price: 1501.83, image: "https://www.nuwkem.co.za/wp-content/uploads/2026/02/Ticra-Vandal-Resistant-Toilet-Roll-Holder-5-Velora-Stainless-Steel-2-side-1.jpg", spec: "High-security stainless steel · jumbo roll · padlock compatible." },

  // ── AIR CARE ───────────────────────────────────────────────────────────────

  { id: "air-freshener-pure-white",           group: "air-freshener", groupName: "Air Freshener Dispenser", category: "air-care", brand: "TICRA™", finish: "pure-white",           code: "1818144", price: 923.76,  image: "https://www.nuwkem.co.za/wp-content/uploads/2026/01/Ticra-Air-Freshener-Dispenser-side.jpg",                          spec: "Programmable timed release · adjustable intensity · battery-powered · wall-mount." },
  { id: "air-freshener-crescent-silver",      group: "air-freshener", groupName: "Air Freshener Dispenser", category: "air-care", brand: "TICRA™", finish: "crescent-silver",       code: "SATI02",  price: 1344.35, image: "https://www.nuwkem.co.za/wp-content/uploads/2026/01/Ticra-Air-Freshener-Dispenser-Crescent-Silver-2-Side-2.jpg",    spec: "Programmable timed release · adjustable intensity · battery-powered." },
  { id: "air-freshener-graphite-black",       group: "air-freshener", groupName: "Air Freshener Dispenser", category: "air-care", brand: "TICRA™", finish: "graphite-black",        code: "BLA12",   price: 1463.42, image: "https://www.nuwkem.co.za/wp-content/uploads/2026/01/Ticra-Air-Freshener-Dispenser-Graphite-Black-2-Side-1.jpg",      spec: "Programmable timed release · adjustable intensity · battery-powered." },
  { id: "air-freshener-graphite-black-steel", group: "air-freshener", groupName: "Air Freshener Dispenser", category: "air-care", brand: "TICRA™", finish: "graphite-black-steel",  code: "PHTIC40", price: 2175.93, image: "https://www.nuwkem.co.za/wp-content/uploads/2026/01/Ticra-Air-Freshener-Graphite-Black-Steel-2.jpg",              spec: "Vandal-resistant steel · programmable timed release · adjustable intensity." },
  { id: "air-freshener-velora-stainless",     group: "air-freshener", groupName: "Air Freshener Dispenser", category: "air-care", brand: "TICRA™", finish: "velora-stainless",      code: "PHTIC02", price: 1951.23, image: "https://www.nuwkem.co.za/wp-content/uploads/2026/01/Ticra-Air-Freshener-Dispenser-Velora-Stainless-Steel-2-Side-1.jpg", spec: "Vandal-resistant stainless steel · programmable timed release.", tag: "Premium" },
  { id: "air-freshener-ember-bronze",         group: "air-freshener", groupName: "Air Freshener Dispenser", category: "air-care", brand: "TICRA™", finish: "ember-bronze",          code: "PHTIC46", price: 2273.87, image: "https://www.nuwkem.co.za/wp-content/uploads/2026/01/Ticra-Air-Freshener-Dispenser-Ember-Bronze-2-Side-1.jpg",      spec: "Vandal-resistant ember-bronze steel · programmable timed release." },

  // ── WASTE BINS ─────────────────────────────────────────────────────────────

  // 12L Sanitary Bin (4 finishes)
  { id: "bin-12l-pure-white",          group: "bin-12l", groupName: "12L Sanitary Bin", category: "waste-bins", brand: "TICRA™", finish: "pure-white",          code: "RMINIPEDWF", price: 1108.13, image: "https://www.nuwkem.co.za/wp-content/uploads/2026/02/Ticra-12L-Sanitary-Bin-Pure-White-Side.jpg",          spec: "12 litre · wall-mount or free-standing · lockable lid · touchless open." },
  { id: "bin-12l-crescent-silver",     group: "bin-12l", groupName: "12L Sanitary Bin", category: "waste-bins", brand: "TICRA™", finish: "crescent-silver",      code: "SATI03",     price: 1885.93, image: "https://www.nuwkem.co.za/wp-content/uploads/2026/02/Ticra-12L-Sanitary-Bin-Crescent-Silver-2-Side.jpg",  spec: "12 litre · wall-mount or free-standing · lockable lid · touchless open." },
  { id: "bin-12l-graphite-black",      group: "bin-12l", groupName: "12L Sanitary Bin", category: "waste-bins", brand: "TICRA™", finish: "graphite-black",       code: "BLA07",      price: 2012.68, image: "https://www.nuwkem.co.za/wp-content/uploads/2026/02/Ticra-12L-Sanitary-Bin-Graphite-Black-2-Side.jpg",  spec: "12 litre · wall-mount or free-standing · lockable lid · touchless open." },
  { id: "bin-12l-ember-bronze",        group: "bin-12l", groupName: "12L Sanitary Bin", category: "waste-bins", brand: "TICRA™", finish: "ember-bronze-plastic",  code: "PHTIC58",    price: 2890.35, image: "https://www.nuwkem.co.za/wp-content/uploads/2026/02/Ticra-12L-Sanitary-Bin-Ember-Bronze-2-Side.jpg",    spec: "12 litre · wall-mount or free-standing · lockable lid · touchless open." },

  // Large Sanitary Bin (4 finishes)
  { id: "bin-large-pure-white",         group: "bin-large", groupName: "Large Sanitary Bin", category: "waste-bins", brand: "TICRA™", finish: "pure-white",          code: "CORSAN1", price: 789.33,  image: "https://www.nuwkem.co.za/wp-content/uploads/2026/02/Ticra-Large-Sanitary-Bin-Pure-White-1-side-1.jpg",          spec: "Large capacity · wall-mount · hygienic foot-pedal open · lockable lid." },
  { id: "bin-large-crescent-silver",    group: "bin-large", groupName: "Large Sanitary Bin", category: "waste-bins", brand: "TICRA™", finish: "crescent-silver",      code: "SATI44",  price: 1663.15, image: "https://www.nuwkem.co.za/wp-content/uploads/2026/02/Ticra-Large-Sanitary-Bin-Crescent-Silver-2-side-1.jpg",      spec: "Large capacity · wall-mount · hygienic foot-pedal open · lockable lid." },
  { id: "bin-large-graphite-black",     group: "bin-large", groupName: "Large Sanitary Bin", category: "waste-bins", brand: "TICRA™", finish: "graphite-black",       code: "BLA26",   price: 1743.81, image: "https://www.nuwkem.co.za/wp-content/uploads/2026/02/Ticra-Large-Sanitary-Bin-Graphite-Black-2-Side-1.jpg",      spec: "Large capacity · wall-mount · hygienic foot-pedal open · lockable lid." },
  { id: "bin-large-ember-bronze",       group: "bin-large", groupName: "Large Sanitary Bin", category: "waste-bins", brand: "TICRA™", finish: "ember-bronze-plastic",  code: "PHTIC82", price: 1755.6,  image: "https://www.nuwkem.co.za/wp-content/uploads/2026/03/Ticra-Large-Sanitary-Bin-Ember-Bronze-Range-2-side.jpg",    spec: "Large capacity · wall-mount · hygienic foot-pedal open · lockable lid." },

  // Slimline Sanitary Bin — steel-only (3 finishes)
  { id: "bin-slimline-velora",         group: "bin-slimline", groupName: "Slimline Sanitary Bin", category: "waste-bins", brand: "TICRA™", finish: "velora-stainless",     code: "EV07",    price: 2051.09, image: "https://www.nuwkem.co.za/wp-content/uploads/2026/02/Ticra-Slimline-Sanitary-Bin-Velora-Stainless-Steel-2-Side-1.jpg", spec: "Slimline steel body · wall-mount · automatic sensor lid · vandal-resistant.", tag: "Premium" },
  { id: "bin-slimline-graphite-steel", group: "bin-slimline", groupName: "Slimline Sanitary Bin", category: "waste-bins", brand: "TICRA™", finish: "graphite-black-steel", code: "PHTIC41", price: 2350.69, image: "https://www.nuwkem.co.za/wp-content/uploads/2026/02/Ticra-Slimline-Sanitary-Bin-Graphite-Black-Steel-2-Side-1.jpg", spec: "Slimline steel body · wall-mount · automatic sensor lid · vandal-resistant." },
  { id: "bin-slimline-ember-bronze",   group: "bin-slimline", groupName: "Slimline Sanitary Bin", category: "waste-bins", brand: "TICRA™", finish: "ember-bronze",         code: "PHTIC57", price: 2313.24, image: "https://www.nuwkem.co.za/wp-content/uploads/2026/02/Ticra-Slimline-Sanitary-Bin-Ember-Bronze-1-Side.jpg",          spec: "Slimline steel body · wall-mount · automatic sensor lid · vandal-resistant." },

  // 27L Wall Bin (3 finishes)
  { id: "bin-27l-pure-white",      group: "bin-27l", groupName: "27L Wall Bin", category: "waste-bins", brand: "TICRA™", finish: "pure-white",      code: "CORE1",   price: 652.97,  image: "https://www.nuwkem.co.za/wp-content/uploads/2026/02/Ticra-27L-Wall-Bin-Pure-White-2-Side.jpg",         spec: "27 litre · wall-mount · swing-lid or open-top · general waste." },
  { id: "bin-27l-crescent-silver", group: "bin-27l", groupName: "27L Wall Bin", category: "waste-bins", brand: "TICRA™", finish: "crescent-silver", code: "SATI43",  price: 1173.43, image: "https://www.nuwkem.co.za/wp-content/uploads/2026/02/Ticra-27L-Wall-Bin-Crescent-Silver-2-Side-1.jpg",  spec: "27 litre · wall-mount · swing-lid or open-top · general waste." },
  { id: "bin-27l-graphite-black",  group: "bin-27l", groupName: "27L Wall Bin", category: "waste-bins", brand: "TICRA™", finish: "graphite-black",  code: "BLA23",   price: 1371.24, image: "https://www.nuwkem.co.za/wp-content/uploads/2026/02/Ticra-27L-Wall-Bin-Graphite-Black-2-Side.jpg",    spec: "27 litre · wall-mount · swing-lid or open-top · general waste." },

  // Slimline Wall Bin (5 finishes)
  { id: "bin-slimwall-white-steel",   group: "bin-slimwall", groupName: "Slimline Wall Bin", category: "waste-bins", brand: "TICRA™", finish: "pure-white-mild-steel",  code: "PHTIC10", price: 1369.32, image: "https://www.nuwkem.co.za/wp-content/uploads/2026/02/Ticra-Slimline-Wall-Bin-Pure-White-Steel-3-side-1.jpg",     spec: "Slimline steel · wall-mount · swing-lid · general waste." },
  { id: "bin-slimwall-silver-steel",  group: "bin-slimwall", groupName: "Slimline Wall Bin", category: "waste-bins", brand: "TICRA™", finish: "crescent-silver-steel",  code: "SATI37",  price: 2077.98, image: "https://www.nuwkem.co.za/wp-content/uploads/2026/02/Ticra-Slimline-Wall-Bin-Crescent-Silver-2-Side-1.jpg",     spec: "Slimline steel · wall-mount · swing-lid · general waste." },
  { id: "bin-slimwall-graphite-steel",group: "bin-slimwall", groupName: "Slimline Wall Bin", category: "waste-bins", brand: "TICRA™", finish: "graphite-black-steel",   code: "BLA09",   price: 2089.5,  image: "https://www.nuwkem.co.za/wp-content/uploads/2026/02/Ticra-Slimline-Wall-Bin-Graphite-Black-Steel-2-Side-1.jpg", spec: "Slimline steel · wall-mount · swing-lid · general waste." },
  { id: "bin-slimwall-velora",        group: "bin-slimwall", groupName: "Slimline Wall Bin", category: "waste-bins", brand: "TICRA™", finish: "velora-stainless",        code: "PHTIC09", price: 1885.93, image: "https://www.nuwkem.co.za/wp-content/uploads/2026/02/Ticra-Slimline-Wall-Bin-Velora-Stainless-Steel-2.jpg",       spec: "Slimline stainless steel · wall-mount · swing-lid.", tag: "Premium" },
  { id: "bin-slimwall-ember-bronze",  group: "bin-slimwall", groupName: "Slimline Wall Bin", category: "waste-bins", brand: "TICRA™", finish: "ember-bronze",            code: "PHTIC54", price: 2523.54, image: "https://www.nuwkem.co.za/wp-content/uploads/2026/02/Ticra-Slimline-Wall-Bin-Ember-Bronze-2-Side-1.jpg",          spec: "Slimline ember-bronze steel · wall-mount · swing-lid." },

  // ── HAND DRYERS ────────────────────────────────────────────────────────────

  { id: "dryer-velora",         group: "hand-dryer", groupName: "Energy Saving Hand Dryer", category: "hand-dryer", brand: "TICRA™", finish: "velora-stainless",      code: "TICZA",   price: 3839.08, image: "https://www.nuwkem.co.za/wp-content/uploads/2026/02/Ticra-Energy-Saving-Hand-Dryer-Velora-Stainless-Steel-2-Side.jpg",   spec: "Energy-efficient · 10–15 sec dry time · low noise · wall-mount.", tag: "Premium" },
  { id: "dryer-white-steel",    group: "hand-dryer", groupName: "Energy Saving Hand Dryer", category: "hand-dryer", brand: "TICRA™", finish: "pure-white-mild-steel",  code: "TICZAW",  price: 4459.4,  image: "https://www.nuwkem.co.za/wp-content/uploads/2026/02/Ticra-Energy-Saving-Hand-Dryer-Pure-White-2-Side-1.jpg",           spec: "Energy-efficient · 10–15 sec dry time · low noise · wall-mount." },
  { id: "dryer-silver-steel",   group: "hand-dryer", groupName: "Energy Saving Hand Dryer", category: "hand-dryer", brand: "TICRA™", finish: "crescent-silver-steel",  code: "SATI40",  price: 4459.4,  image: "https://www.nuwkem.co.za/wp-content/uploads/2026/02/Ticra-Energy-Saving-Hand-Dryer-Crescent-Silver-2-Side-2.jpg",       spec: "Energy-efficient · 10–15 sec dry time · low noise · wall-mount." },
  { id: "dryer-graphite-steel", group: "hand-dryer", groupName: "Energy Saving Hand Dryer", category: "hand-dryer", brand: "TICRA™", finish: "graphite-black-steel",   code: "BLA10",   price: 4459.4,  image: "https://www.nuwkem.co.za/wp-content/uploads/2026/02/Ticra-energy-saving-hand-dryer-graphite-black-steel-2.jpg",          spec: "Energy-efficient · 10–15 sec dry time · low noise · wall-mount." },
  { id: "dryer-ember-bronze",   group: "hand-dryer", groupName: "Energy Saving Hand Dryer", category: "hand-dryer", brand: "TICRA™", finish: "ember-bronze",            code: "PHTIC45", price: 5166.15, image: "https://www.nuwkem.co.za/wp-content/uploads/2026/02/Ticra-energy-Saving-Hand-Dryer-Ember-Bronze-2.jpg",               spec: "Energy-efficient · 10–15 sec dry time · low noise · wall-mount." },

  // ── SMOKING STATIONS ───────────────────────────────────────────────────────

  { id: "smokers-pole-black",     group: "smokers-pole",     groupName: "Smokers Pole",               category: "smoking", brand: "TICRA™", finish: "standard", code: "FGR1BK",      price: 4282.72, image: "https://www.nuwkem.co.za/wp-content/uploads/2026/02/Smokers-Pole-1000-Black.jpg",                         spec: "Free-standing · 1 000mm tall · black powder-coat steel · self-extinguishing." },
  { id: "smokers-wall-station",   group: "smokers-wall",     groupName: "Wall Mounted Smoking Station",category: "smoking", brand: "TICRA™", finish: "standard", code: "FGR1012EBK", price: 1538.32, image: "https://www.nuwkem.co.za/wp-content/uploads/2026/02/Ticra-Smokers-Station-Stainless-Steel-2-side-1.jpg", spec: "Wall-mount · stainless steel · sand-filled butt holder · compact." },

  // ── BABY CHANGING ──────────────────────────────────────────────────────────

  { id: "baby-changing-horizontal", group: "baby-changing", groupName: "Baby Changing Station", category: "baby-changing", brand: "Rubbermaid", finish: "standard", code: "FG781888LPLAT", price: 13040.3, image: "https://www.nuwkem.co.za/wp-content/uploads/2026/02/Baby-Changing-Station-Horizontal-600x600.jpg", spec: "Horizontal fold-down · 136 kg rated · HDPE surface · wall-mount · meets ASTM F2285." },

  // ── CLEANING & ACCESSORIES ─────────────────────────────────────────────────

  { id: "impi-wall-stand",       group: "impi-wall-stand",   groupName: "Impi Wall Stand",               category: "cleaning", brand: "TICRA™",    finish: "standard", code: "PH36",  price: 697.14,  image: "https://www.nuwkem.co.za/wp-content/uploads/2026/02/Ticra-Impi-Wall-Stand-2-1-e1773658200107.jpg",          spec: "Aluminium frame · holds mini paper rolls · wall-mount · garage or workshop use." },
  { id: "garage-floor-stand",    group: "garage-floor-stand",groupName: "Garage Floor Stand",             category: "cleaning", brand: "TICRA™",    finish: "standard", code: "PH32",  price: 937.2,   image: "https://www.nuwkem.co.za/wp-content/uploads/2026/02/Ticra-Garage-Wipe-Floor-Stand-1.jpg",                    spec: "Silver galvanised tubing · floor-standing · holds jumbo garage rolls." },
  { id: "rubbermaid-pulse",      group: "rubbermaid-pulse",  groupName: "Rubbermaid PULSE™ Mop System",   category: "cleaning", brand: "Rubbermaid", finish: "standard", code: "RUB01", price: 3007.5,  image: "https://www.nuwkem.co.za/wp-content/uploads/2026/02/Rubbermaid-Pulse-Microfibre-Mop-System.jpg",            spec: "Microfibre mop system · bucket + wringer + handle + sleeve · professional-grade." },
  { id: "velcro-frame-40cm",     group: "velcro-frame",      groupName: "40cm Velcro Aluminium Frame",    category: "cleaning", brand: "TICRA™",    finish: "standard", code: "RUB02", price: 545.42,  image: "https://www.nuwkem.co.za/wp-content/uploads/2026/02/Velcro-Aluminium-Frame-with-Squeegee-40cm-150x150-1.jpg",spec: "40cm aluminium frame with squeegee · velcro attachment · use with microfibre sleeves." },
  { id: "velcro-sleeve-40cm",    group: "velcro-sleeve",     groupName: "40cm Velcro Microfibre Mop Sleeve",category: "cleaning",brand: "TICRA™",   finish: "standard", code: "RUB03", price: 259.27,  image: "https://www.nuwkem.co.za/wp-content/uploads/2026/02/Velcro-Microfibre-Wet-Mop-Sleeve-40cm-300x300-1.jpg",  spec: "40cm microfibre wet mop sleeve · velcro attachment · machine washable." },
  { id: "hygen-duster",          group: "hygen-duster",      groupName: "Hygen™ Flexi Dust Wand",         category: "cleaning", brand: "Rubbermaid", finish: "standard", code: "RUB04", price: 585.75,  image: "https://www.nuwkem.co.za/wp-content/uploads/2026/02/FlexibleDuster.webp",                                  spec: "Flexible microfibre wand · reaches corners and vents · machine washable head." },
  { id: "condom-disp-ss",        group: "condom-disp",       groupName: "Condom Dispenser",               category: "cleaning", brand: "TICRA™",    finish: "velora-stainless",      code: "J13",  price: 1092.76, image: "https://www.nuwkem.co.za/wp-content/uploads/2026/02/Ticra-Condom-Dispenser-Velora-Stainless-Steel-2-Side.jpg", spec: "Wall-mount · vandal-resistant stainless steel · holds standard-size condoms · lockable.", tag: "Premium" },
  { id: "condom-disp-white",     group: "condom-disp",       groupName: "Condom Dispenser",               category: "cleaning", brand: "TICRA™",    finish: "pure-white-mild-steel", code: "PH49", price: 658.73,  image: "https://www.nuwkem.co.za/wp-content/uploads/2026/02/Ticra-Condom-Dispenser-Pure-White-Steel-2-Side.jpg",      spec: "Wall-mount · mild steel · holds standard-size condoms · lockable." },
]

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

// ── Refill products ─────────────────────────────────────────────────────────

export const refillProducts: Product[] = [
  // Soap Refills
  { id: "ref-soap-1100-ab",   name: "1100ml Foaming Antibacterial Soap Refill", unit: "each", group: "ref-soap-1100-ab",   groupName: "1100ml Foaming Antibacterial Soap Refill", category: "soap-refills", brand: "TICRA™", finish: "standard", code: "PHTIC-1100AB",  price: 236.22, image: "https://www.nuwkem.co.za/wp-content/uploads/2026/02/Ticra-1100ml-Foaming-Antibacterial-Soap-Refill-2-1.jpg",        spec: "Fits 1100ml Auto-Foam Dispenser · antibacterial formula · 2 750 shots." },
  { id: "ref-soap-1100-lot",  name: "1100ml Lotion Foam Soap with Moisturiser",  unit: "each", group: "ref-soap-1100-lot",  groupName: "1100ml Lotion Foam Soap with Moisturiser",  category: "soap-refills", brand: "TICRA™", finish: "standard", code: "PHTIC-1100LT", price: 217.02, image: "https://www.nuwkem.co.za/wp-content/uploads/2026/02/Ticra-1100ml-Lotion-Foam-with-Moisturiser-Refillable-1-1.jpg",   spec: "Fits 1100ml Auto-Foam Dispenser · moisturising formula · 2 750 shots." },
  { id: "ref-soap-800-ab",    name: "800ml Antibacterial Foam Soap Refill",       unit: "each", group: "ref-soap-800-ab",    groupName: "800ml Antibacterial Foam Soap Refill",      category: "soap-refills", brand: "TICRA™", finish: "standard", code: "PHTIC-800AB",  price: 174.77, image: "https://www.nuwkem.co.za/wp-content/uploads/2026/02/Ticra-800ml-Anti-Bacterial-Foam-Soap-Refill-1.jpg",               spec: "Fits 800ml Foam Soap Dispenser · antibacterial formula · 2 000 shots." },
  { id: "ref-soap-800-lot",   name: "800ml Lotion Foam Soap Refill",              unit: "each", group: "ref-soap-800-lot",   groupName: "800ml Lotion Foam Soap Refill",             category: "soap-refills", brand: "TICRA™", finish: "standard", code: "PHTIC-800LT",  price: 127.74, image: "https://www.nuwkem.co.za/wp-content/uploads/2026/02/Ticra-800ml-Lotion-Foam-Soap-Refill-1.jpg",                       spec: "Fits 800ml Foam Soap Dispenser · lotion formula · 2 000 shots." },
  { id: "ref-soap-500-ab",    name: "500ml Foam Antibacterial Hand Wash",         unit: "each", group: "ref-soap-500-ab",    groupName: "500ml Foam Antibacterial Hand Wash",        category: "soap-refills", brand: "TICRA™", finish: "standard", code: "PHTIC-500AB",  price: 147.88, image: "https://www.nuwkem.co.za/wp-content/uploads/2026/02/Ticra-500ml-Foam-Antibacterial-Soap-Refill-1-1.jpg",             spec: "Fits 500ml Flex Dispenser · antibacterial hand wash." },
  { id: "ref-soap-500-foam",  name: "500ml Foam Hand Wash Refill",                unit: "each", group: "ref-soap-500-foam",  groupName: "500ml Foam Hand Wash Refill",               category: "soap-refills", brand: "TICRA™", finish: "standard", code: "PHTIC-500FW",  price: 125.76, image: "https://www.nuwkem.co.za/wp-content/uploads/2026/02/Ticra-500ml-Foam-Hand-Soap-Refil-2-2.jpg",                       spec: "Fits 500ml Flex Dispenser · gentle foam hand wash." },
  { id: "ref-soap-500-hbs",   name: "500ml Lotion Hair & Body Shampoo Refill",    unit: "each", group: "ref-soap-500-hbs",   groupName: "500ml Lotion Hair & Body Shampoo Refill",   category: "soap-refills", brand: "TICRA™", finish: "standard", code: "PHTIC-500HB",  price: 136.36, image: "https://www.nuwkem.co.za/wp-content/uploads/2026/02/Ticra-500ml-Lotion-hair-body-and-shampoo-refill-1-1.jpg",         spec: "Fits 500ml Flex Dispenser · hair & body shampoo." },
  { id: "ref-soap-pink-5l",   name: "Pink Hand Soap Refill (5L)",                 unit: "per 5L", group: "ref-soap-pink",    groupName: "Pink Hand Soap Refill",                     category: "soap-refills", brand: "TICRA™", finish: "standard", code: "PHTIC-5LPS",  price: 228.54, image: "https://www.nuwkem.co.za/wp-content/uploads/2026/02/Ticra-5L-Pink-Hand-Soap-2-1.jpg",                                 spec: "Bulk 5L refill · suitable for 1000ml refillable dispensers · classic pink soap." },

  // Sanitiser Refills
  { id: "ref-san-400ml",   name: "400ml Hand Sanitiser Refill",                   unit: "each",   group: "ref-san-400ml",  groupName: "400ml Hand Sanitiser Refill",               category: "sanitiser-refills", brand: "TICRA™", finish: "standard", code: "PHTIC-S400",  price: 165.16, image: "https://www.nuwkem.co.za/wp-content/uploads/2026/02/Ticra-400ml-Foam-Alcohol-Hand-Sanitiser-Refill-1.jpg",       spec: "Fits 400ml Manual Spray Dispenser · 70% alcohol foam." },
  { id: "ref-san-500ml",   name: "500ml Alcohol+ Hand Sanitiser",                 unit: "each",   group: "ref-san-500ml",  groupName: "500ml Alcohol+ Hand Sanitiser",             category: "sanitiser-refills", brand: "TICRA™", finish: "standard", code: "PHTIC-S500",  price: 263.11, image: "https://www.nuwkem.co.za/wp-content/uploads/2026/02/Ticra-500ml-Alcohol-Hand-Sanitiser-Refill-1-1.jpg",         spec: "Fits 500ml Flex Dispenser · 70% alcohol+ formula." },
  { id: "ref-san-1000ml",  name: "1000ml Foaming Alcohol Hand Sanitiser",         unit: "each",   group: "ref-san-1000ml", groupName: "1000ml Foaming Alcohol Hand Sanitiser",     category: "sanitiser-refills", brand: "TICRA™", finish: "standard", code: "PHTIC-S1000", price: 462.84, image: "https://www.nuwkem.co.za/wp-content/uploads/2026/02/Ticra-1000ml-Alcohol-plus-Hand-Sanitiser-2.jpg",            spec: "Fits 850ml Auto Refillable Dispenser · alcohol-based foam." },
  { id: "ref-san-5l",      name: "5L Hand Sanitiser (Bulk)",                      unit: "per 5L", group: "ref-san-5l",     groupName: "5L Hand Sanitiser (Bulk)",                  category: "sanitiser-refills", brand: "TICRA™", finish: "standard", code: "PHTIC-S5000", price: 511.75, image: "https://www.nuwkem.co.za/wp-content/uploads/2026/02/Ticra-5L-Hand-Sanitiser-2-1.jpg",                            spec: "Bulk 5L · refill for 1000ml refillable dispensers · 70% alcohol." },

  // Paper Towel Refills
  { id: "ref-paper-folded",   name: "Folded Hand Paper Towel (M-Fold 2-Ply)",    unit: "per case", group: "ref-paper-folded",  groupName: "Folded Hand Paper Towel",                category: "paper-refills", brand: "TICRA™", finish: "standard", code: "PT-MFOLD",  price: 460.92, image: "https://www.nuwkem.co.za/wp-content/uploads/2026/02/Folded-Towel-M-Fold-2-Ply-20-x-100-600x600-1.jpg",    spec: "20 packs × 100 sheets · M-fold 2-ply · fits Folded Paper Towel Dispenser." },
  { id: "ref-paper-ac2ply",   name: "2-Ply Auto Cut Paper",                       unit: "per roll", group: "ref-paper-ac2ply",  groupName: "2-Ply Auto Cut Paper",                   category: "paper-refills", brand: "TICRA™", finish: "standard", code: "PT-AC2PLY", price: 614.56, image: "https://www.nuwkem.co.za/wp-content/uploads/2026/02/AutoCut-Hand-Paper-Towel-Refill-new.png",             spec: "Fits Mini Autocut & Sensor Dispensers · 2-ply · single-sheet dispensing." },
  { id: "ref-paper-ac1ply",   name: "1-Ply Auto Cut Paper",                       unit: "per roll", group: "ref-paper-ac1ply",  groupName: "1-Ply Auto Cut Paper",                   category: "paper-refills", brand: "TICRA™", finish: "standard", code: "PT-AC1PLY", price: 574.23, image: "https://www.nuwkem.co.za/wp-content/uploads/2026/02/AutoCut-Hand-Paper-Towel-Refill-new.png",             spec: "Fits Mini Autocut & Sensor Dispensers · 1-ply · single-sheet dispensing." },
  { id: "ref-paper-barrel",   name: "Barrel Centre Feed Paper",                   unit: "per case", group: "ref-paper-barrel",  groupName: "Barrel Centre Feed Paper",               category: "paper-refills", brand: "Tork",   finish: "standard", code: "SC120155",  price: 593.43, image: "https://www.nuwkem.co.za/wp-content/uploads/2026/02/SC120155_B_tork_basic_paper_centrefeed_roll_white_1_ply_300m_6_pack.jpg", spec: "6 × 300m rolls · 1-ply · centre-feed for barrel dispensers." },
  { id: "ref-paper-impi",     name: "Impi Roll",                                  unit: "per roll", group: "ref-paper-impi",    groupName: "Impi Roll",                              category: "paper-refills", brand: "TICRA™", finish: "standard", code: "IMPI01",    price: 316.88, image: "https://www.nuwkem.co.za/wp-content/uploads/2026/02/Mini-Wipe-Roll-Impi-Roll-600x600-1.jpg",            spec: "Mini wipe roll · fits Impi Wall Stand · garage or workshop use." },
  { id: "ref-paper-garage-r", name: "Garage Roll – Virgin Paper",                 unit: "per roll", group: "ref-paper-garage-r",groupName: "Garage Roll – Virgin Paper",             category: "paper-refills", brand: "TICRA™", finish: "standard", code: "GAR-VIRGIN", price: 238.05, image: "https://www.nuwkem.co.za/wp-content/uploads/2026/02/Garage-Rolls-600x600-1.jpg",                    spec: "Virgin fibre · single-ply · heavy-duty workshop wipe." },
  { id: "ref-paper-garage-rc",name: "Jumbo Garage Roll – Recycled Paper",         unit: "per roll", group: "ref-paper-garage-rc",groupName: "Jumbo Garage Roll – Recycled",          category: "paper-refills", brand: "TICRA™", finish: "standard", code: "GAR-RECY",   price: 408.25, image: "https://www.nuwkem.co.za/wp-content/uploads/2026/02/Garage-Rolls-600x600-1.jpg",                    spec: "Recycled fibre · jumbo single-ply roll · heavy-duty workshop wipe." },

  // Toilet Paper
  { id: "ref-tp-2ply",   name: "Toilet Paper 2-Ply",                              unit: "per case", group: "ref-tp-2ply",   groupName: "Toilet Paper 2-Ply",              category: "toilet-paper", brand: "TICRA™", finish: "standard", code: "TP-2PLY",  price: 478.2,  image: "https://www.nuwkem.co.za/wp-content/uploads/2026/02/Toilet-Rolls.jpg",   spec: "2-ply · case pack · fits standard toilet roll holders." },
  { id: "ref-tp-1ply",   name: "Toilet Paper 1-Ply",                              unit: "per case", group: "ref-tp-1ply",   groupName: "Toilet Paper 1-Ply",              category: "toilet-paper", brand: "TICRA™", finish: "standard", code: "TP-1PLY",  price: 382.18, image: "https://www.nuwkem.co.za/wp-content/uploads/2026/02/Toilet-Rolls.jpg",   spec: "1-ply · case pack · fits standard toilet roll holders." },
  { id: "ref-tp-recy",   name: "Mixed Grade 1-Ply Recycled Toilet Paper",         unit: "per case", group: "ref-tp-recy",   groupName: "Recycled Toilet Paper 1-Ply",     category: "toilet-paper", brand: "TICRA™", finish: "standard", code: "TP-RECY",  price: 290,    image: "https://www.nuwkem.co.za/wp-content/uploads/2026/02/Toilet-Rolls.jpg",   spec: "Recycled 1-ply · eco-friendly option · fits standard roll holders." },
  { id: "ref-tp-decca",  name: "Decca Toilet Paper",                              unit: "per case", group: "ref-tp-decca",  groupName: "Decca Toilet Paper",              category: "toilet-paper", brand: "TICRA™", finish: "standard", code: "TP-DECCA", price: 624.16, image: "https://www.nuwkem.co.za/wp-content/uploads/2026/02/Paper-Towels.jpg",   spec: "Premium 2-ply · fits Decca Toilet Roll Holder." },

  // Air Freshener Refills
  { id: "ref-air-75ml",  name: "75ml Fragrance Refill",                           unit: "each", group: "ref-air-75ml",  groupName: "75ml Fragrance Refill",             category: "air-refills", brand: "TICRA™", finish: "standard", code: "PHTIC-AIR", price: 63.76, image: "https://www.nuwkem.co.za/wp-content/uploads/2026/01/Ticra-75ml-Devotions-2.jpg", spec: "Fits TICRA™ Air Freshener Dispenser · multiple scent options." },
  { id: "ref-air-bracket",name: "Air Freshener Anti-Theft Bracket – White",       unit: "each", group: "ref-air-bracket",groupName: "Air Freshener Anti-Theft Bracket",   category: "air-refills", brand: "TICRA™", finish: "standard", code: "PHTIC-ATB", price: 683.7, image: "https://www.nuwkem.co.za/wp-content/uploads/2026/01/Ticra-Air-Freshener-Anti-Theft-Bracket-Pure-White-Steel-Side.jpg", spec: "Steel anti-theft bracket · secures Air Freshener Dispenser · white steel." },

  // Bin Supplies
  { id: "ref-bin-san-liners",  name: "Sanitary Bin Liners (100s)",                unit: "per box", group: "ref-bin-san-liners", groupName: "Sanitary Bin Liners",          category: "bin-supplies", brand: "TICRA™", finish: "standard", code: "PHTIC-SBL",  price: 159.4,   image: "https://www.nuwkem.co.za/wp-content/uploads/2026/02/Ticra-Sanitary-Bin-Liners-Blue-100s-2-fold-2.jpg",     spec: "100 blue liners · 2-fold · for 12L and Large Sanitary Bins." },
  { id: "ref-bin-svc-bags",    name: "Sanitary Bin Service Bags",                 unit: "per box", group: "ref-bin-svc-bags",   groupName: "Sanitary Bin Service Bags",    category: "bin-supplies", brand: "TICRA™", finish: "standard", code: "PHTIC-SBSV", price: 1184.95, image: "https://www.nuwkem.co.za/wp-content/uploads/2026/02/Ticra-Sanitary-Bin-Service-Bag-2-bag-1.jpg",           spec: "Heavy-duty service collection bags · for sanitary bin servicing." },
  { id: "ref-bin-hygiene-30s", name: "Hygiene Bag Refills (30s)",                 unit: "per pack",group: "ref-bin-hygiene-30s",groupName: "Hygiene Bag Refills (30s)",     category: "bin-supplies", brand: "TICRA™", finish: "standard", code: "PHTIC-HBR",  price: 22.09,   image: "https://www.nuwkem.co.za/wp-content/uploads/2026/02/Ticra-Hygiene-Sanitary-Bag-Refill-1.jpg",           spec: "30 hygienic disposal bags per pack · for in-cubicle dispensers." },
  { id: "ref-bin-powder",      name: "Sani Bin Deodoriser Powder",                unit: "each",    group: "ref-bin-powder",     groupName: "Sani Bin Deodoriser Powder",   category: "bin-supplies", brand: "TICRA™", finish: "standard", code: "PHTIC-SBP",  price: 453.24,  image: "https://www.nuwkem.co.za/wp-content/uploads/2026/02/Ticra-Sanitary-Bin-Deodorizer-1.jpg",               spec: "Odour control powder for sanitary bins · fresh fragrance." },
  { id: "ref-bin-liners-100s", name: "Bin Liners 100s – Smokey Clear Small",      unit: "per box", group: "ref-bin-liners-100s",groupName: "Bin Liners 100s Smokey Clear", category: "bin-supplies", brand: "TICRA™", finish: "standard", code: "PHTIC-BL100", price: 153.64, image: "https://www.nuwkem.co.za/wp-content/uploads/2026/02/Ticra-Smokey-Clear-Small-Bin-Liners-100s-2.jpg",       spec: "100 small smokey-clear bin liners · fits most compact waste bins." },
  { id: "ref-bin-liners-20s",  name: "Bin Liners 20s – Smokey Clear Large",       unit: "per pack",group: "ref-bin-liners-20s", groupName: "Bin Liners 20s Smokey Clear",  category: "bin-supplies", brand: "TICRA™", finish: "standard", code: "PHTIC-BL20",  price: 63.38,  image: "https://www.nuwkem.co.za/wp-content/uploads/2026/02/Ticra-Smokey-Clear-Small-Bin-Liners-100s-2.jpg",       spec: "20 large smokey-clear bin liners · fits 27L Wall Bin and Slimline Bins." },
  { id: "ref-bin-refuse-20s",  name: "Refuse Bags 20s – Black 30 Micron",         unit: "per pack",group: "ref-bin-refuse-20s", groupName: "Refuse Bags 20s Black",        category: "bin-supplies", brand: "TICRA™", finish: "standard", code: "PHTIC-RB20",  price: 61.46,  image: "https://www.nuwkem.co.za/wp-content/uploads/2026/02/Ticra-Black-Refuse-Bags-20-1.jpg",                   spec: "20 heavy-duty black refuse bags · 30 micron · for general waste bins." },

  // Urinal Care
  { id: "ref-uri-screen-marine",     name: "URICA Urinal Screen – Marine",        unit: "each",    group: "ref-uri-screen-marine",    groupName: "URICA Urinal Screen Marine",    category: "urinal-care", brand: "TICRA™", finish: "standard", code: "URICA-MR",  price: 44.97,  image: "https://www.nuwkem.co.za/wp-content/uploads/2026/02/Ticra-Urica-Urinal-Screen-Marine-1.jpg",         spec: "Fits all urinals · marine fragrance · up to 30-day freshness." },
  { id: "ref-uri-screen-apple",      name: "URICA Urinal Screen – Apple",         unit: "each",    group: "ref-uri-screen-apple",     groupName: "URICA Urinal Screen Apple",     category: "urinal-care", brand: "TICRA™", finish: "standard", code: "URICA-AP",  price: 44.97,  image: "https://www.nuwkem.co.za/wp-content/uploads/2026/02/Ticra-Urica-Urinal-Screen-Apple-1.jpg",          spec: "Fits all urinals · apple fragrance · up to 30-day freshness." },
  { id: "ref-uri-screen-strawberry", name: "URICA Urinal Screen – Strawberry",    unit: "each",    group: "ref-uri-screen-strawberry",groupName: "URICA Urinal Screen Strawberry", category: "urinal-care", brand: "TICRA™", finish: "standard", code: "URICA-SB",  price: 44.97,  image: "https://www.nuwkem.co.za/wp-content/uploads/2026/02/Ticra-Urica-Urinal-Screen-Strawberry-1.jpg",     spec: "Fits all urinals · strawberry fragrance · up to 30-day freshness." },
  { id: "ref-uri-screen-lemon",      name: "URICA Urinal Screen – Lemon",         unit: "each",    group: "ref-uri-screen-lemon",     groupName: "URICA Urinal Screen Lemon",     category: "urinal-care", brand: "TICRA™", finish: "standard", code: "URICA-LM",  price: 44.97,  image: "https://www.nuwkem.co.za/wp-content/uploads/2026/02/Ticra-Urica-Urinal-Screen-Lemon-1.jpg",          spec: "Fits all urinals · lemon fragrance · up to 30-day freshness." },
  { id: "ref-uri-purinel-mand",      name: "Purinel Mandarin",                    unit: "each",    group: "ref-uri-purinel-mand",     groupName: "Purinel Mandarin",              category: "urinal-care", brand: "TICRA™", finish: "standard", code: "PURIN-MND", price: 87.77,  image: "https://www.nuwkem.co.za/wp-content/uploads/2026/02/Ticra-Mandarin-Purinel-Refill-1.jpg",             spec: "Urinal cleaner cartridge · mandarin fragrance · for Urinal Auto Cleaner Dispenser." },
  { id: "ref-uri-bio-purinel",       name: "Bio Purinel",                         unit: "each",    group: "ref-uri-bio-purinel",      groupName: "Bio Purinel",                   category: "urinal-care", brand: "TICRA™", finish: "standard", code: "PURIN-BIO", price: 100.25, image: "https://www.nuwkem.co.za/wp-content/uploads/2026/02/Ticra-Bio-Purinel-Refill-1.jpg",                   spec: "Bio-enzyme urinal cleaner cartridge · for Urinal Auto Cleaner Dispenser." },
  { id: "ref-uri-inline-kit",        name: "Urinal Inline Kit",                   unit: "each",    group: "ref-uri-inline-kit",       groupName: "Urinal Inline Kit",             category: "urinal-care", brand: "TICRA™", finish: "standard", code: "URI-INLINE",price: 117.15, image: "https://www.nuwkem.co.za/wp-content/uploads/2026/02/Urinal-Inline-Kit.jpg",                            spec: "Installation inline kit for Urinal Auto Cleaner · includes fittings." },
  { id: "ref-uri-saddle-kit",        name: "Plastic Saddle Kit",                  unit: "each",    group: "ref-uri-saddle-kit",       groupName: "Plastic Saddle Kit",            category: "urinal-care", brand: "TICRA™", finish: "standard", code: "URI-SADDLE",price: 165.16, image: "https://www.nuwkem.co.za/wp-content/uploads/2026/02/Urinal-Installation-Saddle-Kit.jpg",               spec: "Plastic saddle installation kit for Urinal Auto Cleaner · includes fittings." },

  // Accessories
  { id: "ref-acc-aa-batt",     name: "AA Batteries – Duracell (2s)",              unit: "per pack", group: "ref-acc-aa-batt",    groupName: "AA Batteries (Duracell)",           category: "accessories", brand: "Duracell", finish: "standard", code: "DUR-AA",   price: 28.81, image: "https://www.nuwkem.co.za/wp-content/uploads/2026/03/1011100_alkaline_plus_AA_2_primary.png",      spec: "For TICRA™ touch-free soap & paper towel dispensers." },
  { id: "ref-acc-c-batt",      name: "C-Cell Batteries – Duracell (2s)",          unit: "per pack", group: "ref-acc-c-batt",     groupName: "C-Cell Batteries (Duracell)",        category: "accessories", brand: "Duracell", finish: "standard", code: "DUR-C",    price: 69.14, image: "https://www.nuwkem.co.za/wp-content/uploads/2026/01/duracell-c.png",                            spec: "For TICRA™ air freshener dispensers." },
  { id: "ref-acc-d-batt",      name: "D-Cell Batteries – Duracell (2s)",          unit: "per pack", group: "ref-acc-d-batt",     groupName: "D-Cell Batteries (Duracell)",        category: "accessories", brand: "Duracell", finish: "standard", code: "DUR-D",    price: 80.66, image: "https://www.nuwkem.co.za/wp-content/uploads/2026/02/1010973_alkaline_plus_D_2_primary.png",      spec: "For TICRA™ urinal auto cleaner dispensers." },
  { id: "ref-acc-ss-cleaner",  name: "Stainless Steel Cleaner 400ml",             unit: "each",     group: "ref-acc-ss-cleaner", groupName: "Stainless Steel Cleaner 400ml",      category: "accessories", brand: "TICRA™",   finish: "standard", code: "TICRA-SSC",price: 169,   image: "https://www.nuwkem.co.za/wp-content/uploads/2026/03/Ticra-Stainless-Steel-Cleaner-1.jpg",        spec: "Cleans and polishes stainless steel dispenser surfaces." },
  { id: "ref-acc-hepa",        name: "HEPA Filter",                               unit: "each",     group: "ref-acc-hepa",       groupName: "HEPA Filter",                        category: "accessories", brand: "TICRA™",   finish: "standard", code: "TICRA-HEPA",price: 96.03, image: "https://www.nuwkem.co.za/wp-content/uploads/2026/02/Ticra-HEPA-Filter-1.jpg",                    spec: "Replacement HEPA filter for TICRA™ hand dryers." },
  { id: "ref-acc-seat-clean",  name: "400ml Seat & Handle Cleaner",               unit: "each",     group: "ref-acc-seat-clean", groupName: "400ml Seat & Handle Cleaner",        category: "accessories", brand: "TICRA™",   finish: "standard", code: "PHTIC-SHC",price: 106.16,image: "https://www.nuwkem.co.za/wp-content/uploads/2026/02/Ticra-400ml-Spray-Toilet-Seat-and-Handle-Sanitiser-1-1.jpg", spec: "Toilet seat & handle sanitiser spray · 400ml · fits 400ml Seat & Handle Dispenser." },
]

export const activeRefillCategories = refillCategories.filter((c) =>
  refillProducts.some((p) => p.category === c.id)
)

export const SUBSCRIBE_DISCOUNT = 0.1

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
