import { SearchX } from "lucide-react"
import { Button } from "@/components/ui/button"
import { activeRefillCategories, productMatches, refillProducts, type CategoryId } from "@/data/products"
import { CatalogueFilters } from "@/components/CatalogueFilters"
import { ProductCard } from "@/components/ProductCard"
import { TrustBar } from "@/components/TrustBar"
import { Reveal } from "@/components/Reveal"
import { useCatalogueParams } from "@/lib/useCatalogueParams"

export function Refills() {
  const { active, query, select, setQuery } = useCatalogueParams(activeRefillCategories)

  const searched = refillProducts.filter((p) => productMatches(p, query))
  const counts: Partial<Record<CategoryId, number>> = {}
  for (const p of searched) counts[p.category] = (counts[p.category] ?? 0) + 1
  const list = active === "all" ? searched : searched.filter((p) => p.category === active)

  return (
    <section aria-labelledby="refills-page-heading" className="py-16 sm:py-24">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-brand-green-ink">Refills &amp; consumables</p>
          <h1 id="refills-page-heading" className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Keep every dispenser stocked
          </h1>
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
          <h2 className="sr-only">Refills</h2>
          <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {list.map((p, i) => (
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
