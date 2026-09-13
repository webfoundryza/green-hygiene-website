import { ArrowRight, Phone, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { company, stats } from "@/data/site"
import { CountUp } from "@/components/CountUp"

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      {/* soft brand wash background */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-32 -left-24 size-96 rounded-full bg-brand-green/20 blur-3xl" />
        <div className="absolute top-10 right-0 size-96 rounded-full bg-brand-blue/20 blur-3xl" />
        <div className="absolute bottom-0 left-1/3 size-80 rounded-full bg-brand-raspberry/10 blur-3xl" />
      </div>

      <div className="mx-auto grid max-w-[1440px] items-center gap-12 px-5 pb-20 pt-14 sm:px-8 lg:grid-cols-2 lg:pb-28 lg:pt-20">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-brand-green/30 bg-brand-green/10 px-4 py-1.5 text-sm font-medium text-brand-green-deep">
            <Sparkles className="size-4" />
            Washroom hygiene specialists · Cape Town
          </span>

          <h1 className="mt-6 text-4xl font-semibold leading-[1.05] tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            Making it{" "}
            <span className="text-gradient-brand">more than clean</span>.
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
            {company.descriptor} Colour coding, deep cleans, pest control,
            washroom servicing and product deliveries — handled by a family-run
            team that delivers on every promise.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button
              render={<a href="#contact" />}
              nativeButton={false}
              size="lg"
              className="h-11 rounded-full px-6 text-base"
            >
              Get a free quote
              <ArrowRight className="size-4" />
            </Button>
            <Button
              render={<a href={company.phoneHref} />}
              nativeButton={false}
              size="lg"
              variant="outline"
              className="h-11 rounded-full px-6 text-base"
            >
              <Phone className="size-4" />
              {company.phone}
            </Button>
          </div>

          <p className="mt-5 text-sm font-medium text-muted-foreground">
            {company.punch} — trusted by Old Mutual, Pick n Pay &amp; more.
          </p>
        </div>

        {/* visual card */}
        <div className="relative">
          <div className="absolute -inset-3 -z-10 rounded-[2rem] brand-swoosh opacity-20 blur-2xl" />
          <div className="overflow-hidden rounded-[1.75rem] border border-border bg-card shadow-xl">
            <div className="h-2.5 w-full brand-swoosh" />
            <img
              src="/brand/cover.jpg"
              alt="Green Hygiene washroom servicing"
              className="aspect-[4/3] w-full object-cover"
            />
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {stats.map((s) => (
              <div
                key={s.label}
                className="rounded-2xl border border-border bg-card px-4 py-3 text-center"
              >
                <CountUp
                  value={s.value}
                  className="text-lg font-semibold text-brand-green-deep"
                />
                <div className="mt-0.5 text-xs leading-tight text-muted-foreground">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
