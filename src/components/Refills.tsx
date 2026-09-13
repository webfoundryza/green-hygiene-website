import { Link, useSearchParams } from "react-router-dom"
import { Repeat, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  activeRefillCategories,
  refillProducts,
  SUBSCRIBE_DISCOUNT,
  type CategoryId,
} from "@/data/products"
import { ProductCard } from "@/components/ProductCard"
import { TrustBar } from "@/components/TrustBar"
import { Reveal } from "@/components/Reveal"

export function Refills() {
  const [params, setParams] = useSearchParams()
  const raw = params.get("category") as CategoryId | null
  const active: CategoryId | "all" =
    raw && activeRefillCategories.some((c) => c.id === raw) ? raw : "all"

  function select(id: CategoryId | "all") {
    setParams(id === "all" ? {} : { category: id }, { replace: true })
  }

  const list =
    active === "all"
      ? refillProducts
      : refillProducts.filter((p) => p.category === active)

  return (
    <section id="refills" className="scroll-mt-20 py-20 sm:py-28">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
        {/* heading */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-brand-green-deep">
            Refills &amp; Consumables
          </p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Keep every dispenser stocked
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">
            Soap, sanitiser, paper, bin liners and more — matched to your TICRA™
            dispensers and shipped from our Cape Town warehouse.
          </p>
        </div>

        <TrustBar className="mt-10" />

        {/* subscribe & save banner — keeps the recurring-delivery offer */}
        <div className="mt-10 overflow-hidden rounded-[1.75rem] border border-brand-green/30 bg-brand-green/5">
          <div className="grid items-center gap-6 p-6 sm:grid-cols-[1fr_auto] sm:p-8">
            <div className="flex items-start gap-4">
              <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-brand-green/15 text-brand-green-deep">
                <Repeat className="size-6" />
              </div>
              <div>
                <h2 className="text-xl font-semibold text-foreground">
                  Never run out — subscribe &amp; save{" "}
                  {Math.round(SUBSCRIBE_DISCOUNT * 100)}%
                </h2>
                <p className="mt-1.5 max-w-xl text-muted-foreground">
                  Set up recurring refill deliveries on your own schedule — weekly,
                  monthly or anything in between — and save on every order. Tell us
                  what you get through and we'll handle the rest.
                </p>
              </div>
            </div>
            <Button
              render={<Link to={{ pathname: "/", hash: "#contact" }} />}
              nativeButton={false}
              size="lg"
              className="h-11 rounded-full px-6 text-base"
            >
              Set up a refill plan
              <ArrowRight className="size-4" />
            </Button>
          </div>
        </div>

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
            All refills
          </button>
          {activeRefillCategories.map((c) => (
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
          {list.map((p, i) => (
            <Reveal key={p.id} delay={i * 30} className="h-full">
              <ProductCard product={p} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
