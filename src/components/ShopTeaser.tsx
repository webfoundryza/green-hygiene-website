import { Link } from "react-router-dom"
import { ArrowRight } from "lucide-react"
import { activeCategories, productGroups } from "@/data/products"
import { DispenserCard } from "@/components/DispenserCard"
import { Reveal } from "@/components/Reveal"
import { HillDivider, LeafScatter, SectionEyebrow } from "@/components/nature"

// Featured: the dispenser with confirmed local photos first, then one model
// from each of the next few categories.
const featured = (() => {
  const picks = productGroups.filter((g) => g.group === "soap-1100")
  for (const c of ["sanitiser", "paper-towel", "toilet-roll"]) {
    const g = productGroups.find((x) => x.category === c)
    if (g) picks.push(g)
  }
  return picks.slice(0, 4)
})()

export function ShopTeaser() {
  return (
    <section id="shop" aria-labelledby="shop-teaser-heading" className="relative scroll-mt-24 overflow-hidden bg-[#f6faf3] pb-32 pt-14 sm:pb-40 sm:pt-20">
      <LeafScatter className="-right-4 top-6 w-28 sm:w-36" />
      <LeafScatter className="-left-6 bottom-28 w-24 rotate-180" opacity={0.35} />
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <SectionEyebrow>Shop</SectionEyebrow>
            <h2 id="shop-teaser-heading" className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              Dispensers and washroom essentials
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              The TICRA™ range in every finish, shipped from our Cape Town warehouse. Prices include VAT.
            </p>
          </div>
          <Link
            to="/shop"
            className="inline-flex h-11 shrink-0 items-center gap-2 rounded-full border border-border bg-background px-5 text-sm font-semibold text-foreground hover:border-brand-green-ink hover:text-brand-green-ink"
          >
            Browse all products
            <ArrowRight className="size-4" aria-hidden />
          </Link>
        </div>

        <nav aria-label="Shop categories" className="-mx-4 mt-8 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0">
          {activeCategories.map((c) => (
            <Link
              key={c.id}
              to={{ pathname: "/shop", search: `?category=${c.id}` }}
              className="inline-flex min-h-10 shrink-0 items-center gap-2 rounded-full border border-border bg-background px-4 text-sm font-medium text-foreground transition-colors hover:border-brand-green-ink hover:text-brand-green-ink"
            >
              <c.icon className="size-4" aria-hidden />
              {c.label}
            </Link>
          ))}
        </nav>

        <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((g, i) => (
            <li key={g.group} className="h-full">
              <Reveal delay={i * 70} className="h-full">
                <DispenserCard group={g} />
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
      {/* night orchard hills leading into the refills section */}
      <HillDivider fill="#163a20" shape="rolling" className="h-16 sm:h-24 lg:h-28" />
      <HillDivider fill="#0f2a17" shape="soft" />
    </section>
  )
}
