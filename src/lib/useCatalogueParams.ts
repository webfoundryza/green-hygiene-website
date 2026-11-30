import { useSearchParams } from "react-router-dom"
import type { CategoryId } from "@/data/products"

/** `?category=` and `?q=` URL state for a catalogue page. */
export function useCatalogueParams(valid: { id: CategoryId }[]) {
  const [params, setParams] = useSearchParams()
  const raw = params.get("category") as CategoryId | null
  const active: CategoryId | "all" = raw && valid.some((c) => c.id === raw) ? raw : "all"
  const query = params.get("q") ?? ""

  function update(next: { category?: CategoryId | "all"; q?: string }) {
    const p = new URLSearchParams(params)
    if (next.category !== undefined) {
      if (next.category === "all") p.delete("category")
      else p.set("category", next.category)
    }
    if (next.q !== undefined) {
      if (next.q) p.set("q", next.q)
      else p.delete("q")
    }
    setParams(p, { replace: true })
  }

  return {
    active,
    query,
    select: (category: CategoryId | "all") => update({ category }),
    setQuery: (q: string) => update({ q }),
  }
}
