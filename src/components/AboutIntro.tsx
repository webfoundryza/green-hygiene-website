import { Link } from "react-router-dom"
import { ArrowRight, Phone } from "lucide-react"
import { company, stats, values } from "@/data/site"
import { FRUIT_COLOURS } from "@/data/fruit"
import { CountUp } from "@/components/CountUp"
import { Reveal } from "@/components/Reveal"
import { HillDivider, LeafScatter, MiniFruit, SectionEyebrow } from "@/components/nature"
import { asset } from "@/lib/asset"
import { cn } from "@/lib/utils"

// where each stat badge floats around the photo on wide screens
const badgeSpots = [
  "lg:-left-8 lg:top-10",
  "lg:-right-6 lg:top-1/3",
  "lg:-left-6 lg:bottom-6",
  "lg:-right-8 lg:-bottom-6",
]

/** Top of the About page: the story, the photo with floating stats. */
export function AboutIntro() {
  return (
    <section aria-labelledby="about-heading" className="relative overflow-hidden bg-[#f6faf3] pb-28 pt-12 sm:pb-36 sm:pt-16">
      <LeafScatter className="-right-4 top-8 w-32" opacity={0.45} />
      <LeafScatter className="-left-6 bottom-24 w-24 rotate-180" opacity={0.3} />

      <div className="relative mx-auto grid max-w-[1300px] grid-cols-1 items-center gap-14 px-4 sm:px-8 lg:grid-cols-[1fr_1.05fr] lg:gap-20 [&>*]:min-w-0">
        <div>
          <SectionEyebrow>About Green Hygiene</SectionEyebrow>
          <h1 id="about-heading" className="mt-3 text-4xl font-semibold leading-[1.08] tracking-tight text-foreground sm:text-5xl">
            A family-run team that <span className="text-gradient-brand">means business</span>
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground">
            Green Hygiene is a family-run business, and our growth and good name have come from delivering on what we
            promise. Every member of our team is cherry-picked to make sure that happens, with enthusiasm and
            follow-through.
          </p>
          <p className="mt-3 max-w-xl text-lg leading-relaxed text-muted-foreground">{company.descriptor}</p>

          <blockquote className="relative mt-8 max-w-xl overflow-hidden rounded-2xl bg-forest p-6 text-white">
            <MiniFruit colour="#8dc63f" className="absolute -right-3 -top-3 h-20 w-16 opacity-20" />
            <p className="text-xl font-semibold">“{company.tagline}”</p>
            <p className="mt-1 text-sm text-forest-muted">{company.punch}. Washroom hygiene across Cape Town.</p>
          </blockquote>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              to="/contact"
              className="inline-flex h-12 items-center gap-2 rounded-full bg-primary px-6 text-base font-semibold text-primary-foreground transition-colors hover:bg-[#276a1d]"
            >
              Request a free quote
              <ArrowRight className="size-4" aria-hidden />
            </Link>
            <a
              href={company.phoneHref}
              className="inline-flex h-12 items-center gap-2 rounded-full px-3 text-base font-medium text-foreground hover:text-brand-green-ink"
            >
              <Phone className="size-4" aria-hidden />
              {company.phone}
            </a>
          </div>
        </div>

        <div className="relative">
          <div className="absolute -inset-4 -z-0 rounded-[2.5rem] brand-swoosh opacity-15 blur-2xl" aria-hidden />
          <figure className="relative overflow-hidden rounded-[2rem] border border-border bg-card shadow-2xl shadow-black/10">
            <div className="h-2.5 w-full brand-swoosh" aria-hidden />
            <img
              src={asset("/brand/cover.jpg")}
              alt="A clean commercial washroom with a row of basins, wall-mounted soap dispensers and a hand dryer"
              width={1920}
              height={620}
              fetchPriority="high"
              className="aspect-[4/3] w-full object-cover"
            />
          </figure>

          {/* stats: floating badges on wide screens, a tidy grid below the photo on small ones */}
          <ul className="mt-4 grid grid-cols-2 gap-3 lg:mt-0 lg:block" aria-label="Green Hygiene at a glance">
            {stats.map((s, i) => (
              <li
                key={s.label}
                className={cn(
                  "flex items-center gap-3 rounded-2xl bg-white/95 px-4 py-3 shadow-lg shadow-black/10 ring-1 ring-border backdrop-blur lg:absolute",
                  badgeSpots[i % badgeSpots.length]
                )}
              >
                <MiniFruit colour={FRUIT_COLOURS[i % FRUIT_COLOURS.length]} className="h-7 w-6 shrink-0" />
                <div>
                  <CountUp value={s.value} className="block text-lg font-semibold leading-tight text-brand-green-ink" />
                  <span className="block text-xs leading-tight text-muted-foreground">{s.label}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <HillDivider fill="#ffffff" shape="rolling" />
    </section>
  )
}

/** "What we stand for": the four values, each with a logo-fruit icon. */
export function AboutValues() {
  return (
    <section aria-labelledby="values-heading" className="relative py-16 sm:py-20">
      <div className="mx-auto max-w-[1300px] px-4 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <SectionEyebrow className="justify-center">What we stand for</SectionEyebrow>
          <h2 id="values-heading" className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Our values
          </h2>
        </div>
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((v, i) => (
            <li key={v.title} className="h-full">
              <Reveal delay={i * 80} className="h-full">
                <div className="group relative h-full overflow-hidden rounded-3xl bg-white p-6 shadow-lg shadow-black/[0.04] ring-1 ring-border transition-[transform,box-shadow] duration-300 hover:shadow-xl motion-safe:hover:-translate-y-1.5">
                  <span className="absolute right-5 top-5 text-sm font-semibold tabular-nums text-muted-foreground/70" aria-hidden>
                    0{i + 1}
                  </span>
                  <span className="inline-flex size-14 items-center justify-center rounded-2xl bg-secondary transition-transform duration-300 motion-safe:group-hover:-rotate-6 motion-safe:group-hover:scale-110">
                    <MiniFruit colour={FRUIT_COLOURS[i % FRUIT_COLOURS.length]} className="h-8 w-7" />
                  </span>
                  <h3 className="mt-5 text-lg font-semibold text-foreground">{v.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{v.body}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
