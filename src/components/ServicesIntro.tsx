import { Link } from "react-router-dom"
import { ArrowRight, Phone } from "lucide-react"
import { HillDivider, LeafScatter, MiniFruit, SectionEyebrow } from "@/components/nature"
import { FRUIT_COLOURS } from "@/data/fruit"
import { Button } from "@/components/ui/button"
import { company, hero, stats } from "@/data/site"
import { CountUp } from "@/components/CountUp"
import { RotatingWord } from "@/components/RotatingWord"
import { asset } from "@/lib/asset"

/** Top of the Services page: the company pitch, stats and photo (moved off the landing page). */
export function ServicesIntro() {
  const words = hero.rotatingWords.length ? hero.rotatingWords : ["more than clean"]
  return (
    <section aria-labelledby="services-page-heading" className="relative overflow-hidden bg-[#f6faf3] pb-24 sm:pb-28">
      <LeafScatter className="-right-4 top-6 w-32" opacity={0.45} />
      <LeafScatter className="-left-6 bottom-24 w-24 rotate-180" opacity={0.3} />
      <div className="relative mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-12 px-4 pb-6 pt-10 sm:px-8 sm:pt-14 lg:grid-cols-[1.05fr_1fr] lg:pt-20 [&>*]:min-w-0">
        <div>
          <SectionEyebrow>Our services</SectionEyebrow>
          <h1
            id="services-page-heading"
            className="mt-3 text-[2.5rem] font-semibold leading-[1.05] tracking-tight text-foreground sm:text-5xl lg:text-[4rem]"
          >
            <span className="sr-only">
              {hero.headlineStart} {words.join(", ")}.
            </span>
            <span aria-hidden>{hero.headlineStart} </span>
            <RotatingWord words={words} className="text-gradient-brand" />
            <span aria-hidden>.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">{hero.intro}</p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button
              render={<Link to="/contact" />}
              nativeButton={false}
              size="lg"
              className="h-12 rounded-full px-6 text-base"
            >
              {hero.primaryCta}
              <ArrowRight className="size-4" aria-hidden />
            </Button>
            <a
              href={company.phoneHref}
              className="inline-flex h-12 items-center gap-2 rounded-full px-3 text-base font-medium text-foreground hover:text-brand-green-ink"
            >
              <Phone className="size-4" aria-hidden />
              {company.phone}
            </a>
          </div>
          <p className="mt-5 text-sm font-medium text-muted-foreground">{hero.trustLine}</p>
        </div>

        <div>
          <div className="overflow-hidden rounded-[1.75rem] border border-border bg-card shadow-xl">
            <div className="h-2.5 w-full brand-swoosh" aria-hidden />
            <img
              src={asset("/brand/cover.jpg")}
              alt="A clean commercial washroom with a row of basins, wall-mounted soap dispensers and a hand dryer"
              width={1920}
              height={620}
              fetchPriority="high"
              className="aspect-[16/9] w-full object-cover"
            />
          </div>
          <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4" aria-label="Green Hygiene at a glance">
            {stats.map((st, i) => (
              <li key={st.label} className="flex flex-col items-center rounded-2xl bg-white px-3 py-3 text-center shadow-sm ring-1 ring-border">
                <MiniFruit colour={FRUIT_COLOURS[i % FRUIT_COLOURS.length]} className="h-5 w-4" />
                <CountUp value={st.value} className="mt-1 block text-lg font-semibold text-brand-green-ink" />
                <span className="block text-xs leading-tight text-muted-foreground">{st.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <HillDivider fill="#ffffff" shape="rolling" />
    </section>
  )
}
