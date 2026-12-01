// Shared page building blocks so every page shares the orchard look:
// a meadow header at the top and a dark "forest" call-to-action panel.
import type { ReactNode } from "react"
import { Link } from "react-router-dom"
import { ArrowRight, Phone } from "lucide-react"
import { company } from "@/data/site"
import { HillDivider, LeafScatter, MiniFruit, SectionEyebrow } from "@/components/nature"
import { cn } from "@/lib/utils"

/** Meadow-green page header: seedling eyebrow, big heading, leaves, hill edge. */
export function PageHero({
  id,
  eyebrow,
  title,
  intro,
  children,
}: {
  id: string
  eyebrow: string
  title: ReactNode
  intro?: ReactNode
  children?: ReactNode
}) {
  return (
    <section aria-labelledby={id} className="relative overflow-hidden bg-[#f6faf3] pb-20 pt-12 sm:pb-24 sm:pt-16">
      <LeafScatter className="-right-4 top-6 w-28 sm:w-36" opacity={0.45} />
      <LeafScatter className="-left-6 bottom-16 w-20 rotate-180 sm:w-24" opacity={0.3} />
      <div className="relative mx-auto max-w-3xl px-4 text-center sm:px-8">
        <SectionEyebrow className="justify-center">{eyebrow}</SectionEyebrow>
        <h1 id={id} className="mt-3 text-4xl font-semibold leading-[1.08] tracking-tight text-foreground sm:text-5xl">
          {title}
        </h1>
        {intro && <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground">{intro}</p>}
        {children}
      </div>
      <HillDivider fill="#ffffff" shape="rolling" />
    </section>
  )
}

/** Dark "forest" call-to-action panel with the three logo fruit. */
export function ForestCta({
  title,
  body,
  cta = "Request a free quote",
  to = "/contact",
  showPhone = true,
  className,
}: {
  title: string
  body: string
  cta?: string
  to?: string
  showPhone?: boolean
  className?: string
}) {
  return (
    <div className={cn("relative overflow-hidden rounded-[2rem] bg-forest px-6 py-10 text-center text-white sm:px-12", className)}>
      <div className="pointer-events-none absolute -right-16 -top-16 size-64 rounded-full bg-brand-green/25 blur-3xl" aria-hidden />
      <div className="pointer-events-none absolute -bottom-20 -left-10 size-56 rounded-full bg-brand-blue/10 blur-3xl" aria-hidden />
      <div className="relative mx-auto flex max-w-xl flex-col items-center">
        <span className="flex gap-1.5" aria-hidden>
          {["#e04a86", "#5bc2e7", "#8dc63f"].map((c) => (
            <MiniFruit key={c} colour={c} className="h-7 w-6" />
          ))}
        </span>
        <h2 className="mt-4 text-2xl font-semibold tracking-tight sm:text-3xl">{title}</h2>
        <p className="mt-2 text-forest-muted">{body}</p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <Link
            to={to}
            className="inline-flex h-12 items-center gap-2 rounded-full bg-brand-lime px-6 font-semibold text-forest transition-colors hover:bg-[#a3d65a]"
          >
            {cta}
            <ArrowRight className="size-4" aria-hidden />
          </Link>
          {showPhone && (
            <a
              href={company.phoneHref}
              className="inline-flex h-12 items-center gap-2 rounded-full border border-white/25 px-5 font-semibold text-white transition-colors hover:border-brand-lime hover:text-brand-lime"
            >
              <Phone className="size-4" aria-hidden />
              {company.phone}
            </a>
          )}
        </div>
      </div>
    </div>
  )
}
