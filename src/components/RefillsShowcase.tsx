import { Link } from "react-router-dom"
import { ArrowRight, Check } from "lucide-react"
import { LiveRefillCard } from "@/components/LiveRefillCard"
import { RefillPlanner } from "@/components/RefillPlanner"
import { refillProducts } from "@/data/products"

const points = [
  "Soap, sanitiser, paper, liners and urinal care",
  "Matched to the TICRA™ dispensers we supply",
  "Delivered from our Cape Town warehouse",
]

/** Dark "forest" refills section: copy + illustrative refill card + planner. */
export function RefillsShowcase({
  showIntro = true,
  heading = "Keep every dispenser stocked",
}: {
  showIntro?: boolean
  heading?: string
}) {
  return (
    <section
      id="refills"
      aria-labelledby="refills-heading"
      className="relative scroll-mt-24 overflow-hidden bg-forest py-20 text-white sm:py-28"
    >
      <div className="pointer-events-none absolute -right-40 -top-40 size-[32rem] rounded-full bg-brand-green/20 blur-3xl" aria-hidden />
      <div className="pointer-events-none absolute -bottom-48 -left-32 size-[28rem] rounded-full bg-brand-blue/10 blur-3xl" aria-hidden />

      <div className="relative mx-auto grid max-w-[1440px] grid-cols-1 gap-10 px-4 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14 [&>*]:min-w-0">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-brand-lime">Refills &amp; consumables</p>
          <h2 id="refills-heading" className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
            {heading}
          </h2>
          {showIntro && (
            <>
              <p className="mt-4 max-w-xl text-lg leading-relaxed text-forest-muted">
                {refillProducts.length} refills and consumables, priced in rand including VAT. Plan what you use, then let
                us handle the restocking on your service visits.
              </p>
              <ul className="mt-6 space-y-2.5">
                {points.map((p) => (
                  <li key={p} className="flex items-start gap-2.5 text-white">
                    <Check className="mt-0.5 size-5 shrink-0 text-brand-lime" aria-hidden />
                    {p}
                  </li>
                ))}
              </ul>
              <Link
                to="/refills"
                className="mt-8 inline-flex h-11 items-center gap-2 rounded-full bg-brand-lime px-5 text-sm font-semibold text-forest transition-colors hover:bg-[#a3d65a]"
              >
                Shop refills
                <ArrowRight className="size-4" aria-hidden />
              </Link>
            </>
          )}
          <LiveRefillCard className="mt-10 max-w-md" />
        </div>

        <RefillPlanner />
      </div>
    </section>
  )
}
