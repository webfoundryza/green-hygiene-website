import { Link } from "react-router-dom"
import { ArrowDown } from "lucide-react"
import { HillDivider, LeafScatter, MiniFruit, SectionEyebrow } from "@/components/nature"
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
  nextFill = "#ffffff",
  headingLevel = "h2",
}: {
  /** h1 when the showcase opens the Refills page */
  headingLevel?: "h1" | "h2"
  showIntro?: boolean
  heading?: string
  /** background colour of whatever follows, for the hill edge at the bottom */
  nextFill?: string
}) {
  const Heading = headingLevel
  return (
    <section
      id="refills"
      aria-labelledby="refills-heading"
      className="relative scroll-mt-24 overflow-hidden bg-forest pb-28 pt-12 text-white sm:pb-36 sm:pt-16"
    >
      <div className="pointer-events-none absolute -right-40 -top-40 size-[32rem] rounded-full bg-brand-green/20 blur-3xl" aria-hidden />
      <div className="pointer-events-none absolute -bottom-48 -left-32 size-[28rem] rounded-full bg-brand-blue/10 blur-3xl" aria-hidden />
      {/* a few fireflies */}
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        {[[8, 18], [22, 9], [47, 14], [63, 6], [78, 20], [91, 11], [35, 30], [70, 34]].map(([x, y], i) => (
          <span key={i} className="absolute size-1.5 rounded-full bg-brand-lime/70 shadow-[0_0_10px_3px_rgba(141,198,63,0.45)]" style={{ left: `${x}%`, top: `${y}%` }} />
        ))}
      </div>
      <LeafScatter className="right-4 bottom-24 w-28" opacity={0.25} />

      <div className="relative mx-auto grid max-w-[1440px] grid-cols-1 gap-10 px-4 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14 [&>*]:min-w-0">
        <div>
          <SectionEyebrow tone="dark">Refills &amp; consumables</SectionEyebrow>
          <Heading id="refills-heading" className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">
            {heading}
          </Heading>
          {showIntro && (
            <>
              <p className="mt-4 max-w-xl text-lg leading-relaxed text-forest-muted">
                {refillProducts.length} refills and consumables, priced in rand including VAT. Plan what you use, then let
                us handle the restocking on your service visits.
              </p>
              <ul className="mt-6 space-y-2.5">
                {points.map((p, i) => (
                  <li key={p} className="flex items-start gap-2.5 text-white">
                    <MiniFruit colour={["#e04a86", "#5bc2e7", "#8dc63f"][i % 3]} className="mt-0.5 h-5 w-4 shrink-0" />
                    {p}
                  </li>
                ))}
              </ul>
              <Link
                to={{ pathname: "/refills", hash: "#catalogue" }}
                className="mt-8 inline-flex h-11 items-center gap-2 rounded-full bg-brand-lime px-5 text-sm font-semibold text-forest transition-colors hover:bg-[#a3d65a]"
              >
                Browse all refills
                <ArrowDown className="size-4" aria-hidden />
              </Link>
            </>
          )}
          <LiveRefillCard className="mt-10 max-w-md" />
        </div>

        <div id="planner" className="scroll-mt-24">
          <RefillPlanner headingLevel={headingLevel === "h1" ? "h2" : "h3"} />
        </div>
      </div>
      <HillDivider fill={nextFill} shape="soft" />
    </section>
  )
}
