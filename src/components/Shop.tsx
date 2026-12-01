import { SearchX } from "lucide-react"
import { Button } from "@/components/ui/button"
import { activeCategories, groupMatches, productGroups, type CategoryId } from "@/data/products"
import { CatalogueFilters } from "@/components/CatalogueFilters"
import { DispenserCard } from "@/components/DispenserCard"
import { TrustBar } from "@/components/TrustBar"
import { ForestCta, PageHero } from "@/components/PageParts"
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
    <>
    <PageHero
      id="shop-heading"
      eyebrow="Shop · TICRA™ dispensers"
      title={<>Washroom dispensers, <span className="text-gradient-brand">in every finish</span></>}
      intro="Choose your finish, from Pure White to Velora Stainless Steel. Prices in rand, including VAT. Shipped from our Cape Town warehouse."
    />
    <section id="shop" className="scroll-mt-24 pb-36 pt-4 sm:pb-44">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
        <h2 className="sr-only">Products</h2>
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
        <ForestCta
          className="mt-10"
          title="Buying for a business?"
          body="Open a trade account for purchase-order ordering, monthly invoicing on terms and volume pricing, the way our corporate clients prefer to buy."
          cta="Request a trade account"
        />
      </div>
    </section>
    </>
  )
}
