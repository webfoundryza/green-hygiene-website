import { Link } from "react-router-dom"
import { ArrowRight, Phone, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { company, hero, stats } from "@/data/site"
import { CountUp } from "@/components/CountUp"
import { RotatingWord } from "@/components/RotatingWord"
import { asset } from "@/lib/asset"

/** Top of the Services page: the company pitch, stats and photo (moved off the landing page). */
export function ServicesIntro() {
  const words = hero.rotatingWords.length ? hero.rotatingWords : ["more than clean"]
  return (
    <section aria-labelledby="services-page-heading" className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <div className="absolute -left-24 -top-32 size-96 rounded-full bg-brand-green/15 blur-3xl" />
        <div className="absolute right-0 top-10 size-96 rounded-full bg-brand-blue/15 blur-3xl" />
      </div>
      <div className="relative mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-12 px-4 pb-6 pt-10 sm:px-8 sm:pt-14 lg:grid-cols-[1.05fr_1fr] lg:pt-20 [&>*]:min-w-0">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-brand-green/30 bg-brand-green/10 px-4 py-1.5 text-sm font-medium text-brand-green-ink">
            <Sparkles className="size-4" aria-hidden />
            {hero.eyebrow}
          </span>
          <h1
            id="services-page-heading"
            className="mt-6 text-[2.5rem] font-semibold leading-[1.05] tracking-tight text-foreground sm:text-5xl lg:text-[4rem]"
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
              render={<Link to={{ pathname: "/", hash: "#contact" }} />}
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
          <dl className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label} className="rounded-2xl border border-border bg-card px-3 py-3 text-center">
                <dt className="sr-only">{s.label}</dt>
                <dd>
                  <CountUp value={s.value} className="block text-lg font-semibold text-brand-green-ink" />
                  <span aria-hidden className="mt-0.5 block text-xs leading-tight text-muted-foreground">
                    {s.label}
                  </span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
