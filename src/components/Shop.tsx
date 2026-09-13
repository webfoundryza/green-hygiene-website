import { Link, useSearchParams } from "react-router-dom"
import { Building2, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { activeCategories, productGroups, type CategoryId } from "@/data/products"
import { DispenserCard } from "@/components/DispenserCard"
import { TrustBar } from "@/components/TrustBar"
import { Reveal } from "@/components/Reveal"

export function Shop() {
  const [searchParams, setSearchParams] = useSearchParams()
  const param = searchParams.get("category") as CategoryId | null
  const active: CategoryId | "all" =
    param && activeCategories.some((c) => c.id === param) ? param : "all"

  function select(id: CategoryId | "all") {
    setSearchParams(id === "all" ? {} : { category: id }, { replace: true })
  }

  const list =
    active === "all"
      ? productGroups
      : productGroups.filter((g) => g.category === active)

  return (
    <section id="shop" className="scroll-mt-20 py-20 sm:py-28">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-brand-green-deep">
            Shop · TICRA™ Dispensers
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Washroom dispensers, in every finish
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            The full TICRA™ dispenser range — choose your finish, from Pure White
            to Velora Stainless Steel. Shipped from our Cape Town warehouse.
          </p>
        </div>

        <TrustBar className="mt-10" />

        {/* category filter */}
        <div className="mt-10 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => select("all")}
            className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
              active === "all"
                ? "border-brand-green bg-brand-green/10 text-brand-green-deep"
                : "border-border text-muted-foreground hover:border-brand-green/40"
            }`}
          >
            All dispensers
          </button>
          {activeCategories.map((c) => (
            <button
              key={c.id}
              onClick={() => select(c.id)}
              className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                active === c.id
                  ? "border-brand-green bg-brand-green/10 text-brand-green-deep"
                  : "border-border text-muted-foreground hover:border-brand-green/40"
              }`}
            >
              <c.icon className="size-4" />
              {c.label}
            </button>
          ))}
        </div>

        {/* product grid */}
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {list.map((g, i) => (
            <Reveal key={g.group} delay={i * 40} className="h-full">
              <DispenserCard group={g} />
            </Reveal>
          ))}
        </div>

        {/* corporate / trade-account track */}
        <div className="mt-14 overflow-hidden rounded-[1.75rem] border border-border bg-card">
          <div className="grid items-center gap-6 p-8 sm:grid-cols-[1fr_auto] sm:p-10">
            <div className="flex items-start gap-4">
              <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-brand-green/10 text-brand-green-deep">
                <Building2 className="size-6" />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-foreground">
                  Buying for a business?
                </h3>
                <p className="mt-1.5 max-w-xl text-muted-foreground">
                  Skip card checkout. Open a trade account for purchase-order
                  ordering, monthly invoicing on terms and volume pricing —
                  the way our corporate clients prefer to buy.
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
              <ArrowRight className="size-4" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
