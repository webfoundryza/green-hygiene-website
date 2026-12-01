import { Link } from "react-router-dom"
import { ArrowRight, Building2, SearchX } from "lucide-react"
import { Button } from "@/components/ui/button"
import { activeCategories, groupMatches, productGroups, type CategoryId } from "@/data/products"
import { CatalogueFilters } from "@/components/CatalogueFilters"
import { DispenserCard } from "@/components/DispenserCard"
import { TrustBar } from "@/components/TrustBar"
import { Reveal } from "@/components/Reveal"
import { useCatalogueParams } from "@/lib/useCatalogueParams"

export function Shop() {
  const { active, query, select, setQuery } = useCatalogueParams(activeCategories)

  // counts reflect the search, so chips show how many hits each category has
  const searched = productGroups.filter((g) => groupMatches(g, query))
  const counts: Partial<Record<CategoryId, number>> = {}
  for (const g of searched) counts[g.category] = (counts[g.category] ?? 0) + 1
  const list = active === "all" ? searched : searched.filter((g) => g.category === active)

  return (
    <section id="shop" aria-labelledby="shop-heading" className="scroll-mt-24 py-16 sm:py-24">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-brand-green-ink">Shop · TICRA™ dispensers</p>
          <h1 id="shop-heading" className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Washroom dispensers, in every finish
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">
            Choose your finish, from Pure White to Velora Stainless Steel. Prices in rand, including VAT. Shipped from our
            Cape Town warehouse.
          </p>
        </div>

        <div className="mt-10">
          <CatalogueFilters
            categories={activeCategories}
            counts={counts}
            active={active}
            onSelect={select}
            allLabel="All products"
            query={query}
            onQuery={setQuery}
            placeholder="Search by product, finish or code"
            resultCount={list.length}
            noun={["product", "products"]}
          />
        </div>

        {list.length === 0 ? (
          <div className="mx-auto mt-12 flex max-w-md flex-col items-center rounded-2xl border border-border bg-card p-10 text-center">
            <SearchX className="size-8 text-muted-foreground" aria-hidden />
            <p className="mt-3 font-semibold text-foreground">No products found</p>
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
          <h2 className="sr-only">Products</h2>
          <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {list.map((g, i) => (
              <li key={g.group} className="h-full">
                <Reveal delay={(i % 8) * 40} className="h-full">
                  <DispenserCard group={g} />
                </Reveal>
              </li>
            ))}
          </ul>
          </>
        )}

        <TrustBar className="mt-14" />

        {/* corporate / trade-account track */}
        <div className="mt-8 overflow-hidden rounded-[1.75rem] border border-border bg-card">
          <div className="grid items-center gap-6 p-6 sm:grid-cols-[1fr_auto] sm:p-10">
            <div className="flex items-start gap-4">
              <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-brand-green/10 text-brand-green-ink">
                <Building2 className="size-6" aria-hidden />
              </div>
              <div>
                <h2 className="text-xl font-semibold text-foreground">Buying for a business?</h2>
                <p className="mt-1.5 max-w-xl text-muted-foreground">
                  Open a trade account for purchase-order ordering, monthly invoicing on terms and volume pricing — the way
                  our corporate clients prefer to buy.
                </p>
              </div>
            </div>
            <Button
              render={<Link to={{ pathname: "/", hash: "#contact" }} />}
              nativeButton={false}
              size="lg"
              variant="outline"
              className="h-11 rounded-full px-6 text-base"
            >
              Request a trade account
              <ArrowRight className="size-4" aria-hidden />
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
