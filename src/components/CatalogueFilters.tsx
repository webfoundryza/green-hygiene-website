import { useId } from "react"
import { Search, X } from "lucide-react"
import type { Category, CategoryId } from "@/data/products"
import { cn } from "@/lib/utils"

/** Category chips + search box, shared by the Shop and Refills pages. */
export function CatalogueFilters({
  categories,
  counts,
  active,
  onSelect,
  allLabel,
  query,
  onQuery,
  placeholder,
  resultCount,
  noun,
}: {
  categories: Category[]
  counts: Partial<Record<CategoryId, number>>
  active: CategoryId | "all"
  onSelect: (id: CategoryId | "all") => void
  allLabel: string
  query: string
  onQuery: (q: string) => void
  placeholder: string
  resultCount: number
  noun: [singular: string, plural: string]
}) {
  const searchId = useId()
  const total = Object.values(counts).reduce((a, b) => a + (b ?? 0), 0)

  const chip = (selected: boolean) =>
    cn(
      "inline-flex min-h-10 shrink-0 items-center gap-2 rounded-full border px-4 text-sm font-medium transition-colors",
      selected
        ? "border-brand-green-ink bg-brand-green-ink text-white"
        : "border-border bg-background text-foreground hover:border-brand-green-ink hover:text-brand-green-ink"
    )

  return (
    <div className="space-y-4">
      <form role="search" onSubmit={(e) => e.preventDefault()} className="mx-auto max-w-xl">
        <label htmlFor={searchId} className="sr-only">
          {placeholder}
        </label>
        <div className="relative">
          <Search className="pointer-events-none absolute left-4 top-1/2 size-4.5 -translate-y-1/2 text-muted-foreground" aria-hidden />
          <input
            id={searchId}
            type="search"
            value={query}
            onChange={(e) => onQuery(e.target.value)}
            placeholder={placeholder}
            autoComplete="off"
            className="h-12 w-full rounded-full border border-border bg-background pl-11 pr-11 text-base text-foreground shadow-sm placeholder:text-muted-foreground focus-visible:border-brand-green-ink"
          />
          {query && (
            <button
              type="button"
              onClick={() => onQuery("")}
              className="absolute right-2 top-1/2 inline-flex size-9 -translate-y-1/2 items-center justify-center rounded-full text-muted-foreground hover:bg-accent hover:text-foreground"
              aria-label="Clear search"
            >
              <X className="size-4" />
            </button>
          )}
        </div>
      </form>

      <div role="group" aria-label="Filter by category" className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:justify-center sm:overflow-visible sm:px-0">
        <button type="button" onClick={() => onSelect("all")} aria-pressed={active === "all"} className={chip(active === "all")}>
          {allLabel}
          <span className="text-xs">{total}</span>
        </button>
        {categories.map((c) => (
          <button key={c.id} type="button" onClick={() => onSelect(c.id)} aria-pressed={active === c.id} className={chip(active === c.id)}>
            <c.icon className="size-4" aria-hidden />
            {c.label}
            <span className="text-xs">{counts[c.id] ?? 0}</span>
          </button>
        ))}
      </div>

      <p className="text-center text-sm text-muted-foreground" role="status" aria-live="polite">
        {resultCount} {resultCount === 1 ? noun[0] : noun[1]}
        {query ? ` matching “${query}”` : ""}
      </p>
    </div>
  )
}
