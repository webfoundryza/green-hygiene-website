import { useEffect, useState } from "react"
import { SearchX } from "lucide-react"
import { Button } from "@/components/ui/button"
import { activeRefillCategories, productMatches, refillProducts, type CategoryId } from "@/data/products"
import { CatalogueFilters } from "@/components/CatalogueFilters"
import { ProductCard } from "@/components/ProductCard"
import { TrustBar } from "@/components/TrustBar"
import { Reveal } from "@/components/Reveal"
import { SectionEyebrow } from "@/components/nature"
import { useCatalogueParams } from "@/lib/useCatalogueParams"

export function Refills() {
  const { active, query, select, setQuery } = useCatalogueParams(activeRefillCategories)

  // The catalogue sits below the showcase, so render a first handful straight
  // away and the rest once the browser is idle (keeps the main thread free
  // while the page loads).
  const [showAll, setShowAll] = useState(false)
  useEffect(() => {
    const w = window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number }
    if (w.requestIdleCallback) {
      const id = w.requestIdleCallback(() => setShowAll(true), { timeout: 1500 })
      return () => (window as Window & { cancelIdleCallback?: (id: number) => void }).cancelIdleCallback?.(id)
    }
    const t = window.setTimeout(() => setShowAll(true), 300)
    return () => window.clearTimeout(t)
  }, [])

  const searched = refillProducts.filter((p) => productMatches(p, query))
  const counts: Partial<Record<CategoryId, number>> = {}
  for (const p of searched) counts[p.category] = (counts[p.category] ?? 0) + 1
  const list = active === "all" ? searched : searched.filter((p) => p.category === active)

  return (
    <section id="catalogue" aria-labelledby="refills-page-heading" className="scroll-mt-24 pb-36 pt-12 sm:pb-44 sm:pt-16">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <SectionEyebrow className="justify-center">The full range</SectionEyebrow>
          <h2 id="refills-page-heading" className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            All refills &amp; consumables
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Soap, sanitiser, paper, bin liners and more — matched to your TICRA™ dispensers. Prices in rand, including VAT.
          </p>
        </div>

        <div className="mt-10">
          <CatalogueFilters
            categories={activeRefillCategories}
            counts={counts}
            active={active}
            onSelect={select}
            allLabel="All refills"
            query={query}
            onQuery={setQuery}
            placeholder="Search refills by name or code"
            resultCount={list.length}
            noun={["refill", "refills"]}
          />
        </div>

        {list.length === 0 ? (
          <div className="mx-auto mt-12 flex max-w-md flex-col items-center rounded-2xl border border-border bg-card p-10 text-center">
            <SearchX className="size-8 text-muted-foreground" aria-hidden />
            <p className="mt-3 font-semibold text-foreground">No refills found</p>
            <p className="mt-1 text-sm text-muted-foreground">Try a different search, or browse all categories.</p>
            <Button
              variant="outline"
              className="mt-5 rounded-full"
              onClick={() => {
                setQuery("")
                select("all")
              }}
            >
              Clear filters
            </Button>
          </div>
        ) : (
          <>
          <h3 className="sr-only">Refills</h3>
          <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {(showAll || query || active !== "all" ? list : list.slice(0, 8)).map((p, i) => (
              <li key={p.id} className="h-full">
                <Reveal delay={(i % 8) * 40} className="h-full">
                  <ProductCard product={p} />
                </Reveal>
              </li>
            ))}
          </ul>
          </>
        )}

        <TrustBar className="mt-14" />
      </div>
    </section>
  )
}
