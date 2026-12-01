import { services } from "@/data/site"

/** Logo-fruit colours on the hero tree: cherry, blue, green (cycled per service). */
export const FRUIT_COLOURS = ["#b81c59", "#3fa9d6", "#4cb042"] as const

export function fruitColour(serviceTitle: string) {
  const i = services.findIndex((s) => s.title === serviceTitle)
  return FRUIT_COLOURS[(i < 0 ? 0 : i) % FRUIT_COLOURS.length]
}
