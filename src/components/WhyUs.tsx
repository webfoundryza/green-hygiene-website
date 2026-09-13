import { Check } from "lucide-react"
import { company, values } from "@/data/site"
import { Reveal } from "@/components/Reveal"

export function WhyUs() {
  return (
    <section
      id="why"
      className="scroll-mt-20 border-y border-border bg-secondary/40 py-20 sm:py-28"
    >
      <div className="mx-auto grid max-w-[1440px] gap-14 px-5 sm:px-8 lg:grid-cols-2 lg:items-center">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-brand-green-deep">
            Why Green Hygiene
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            A family-run team that means business
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            Green Hygiene is a family-run business, and our growth and good name
            have come from delivering on what we promise. Every member of our
            team is cherry-picked to make sure that happens — with enthusiasm and
            follow-through.
          </p>

          <div className="mt-8 rounded-2xl border border-border bg-card p-6">
            <p className="text-base font-medium text-foreground">
              “{company.tagline}”
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              {company.punch} — washroom hygiene products &amp; services across
              Cape Town.
            </p>
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          {values.map((v, i) => (
            <Reveal key={v.title} delay={i * 70} className="h-full">
              <div className="h-full rounded-2xl border border-border bg-card p-6">
                <div className="inline-flex size-9 items-center justify-center rounded-full bg-brand-green/12 text-brand-green-deep">
                  <Check className="size-5" />
                </div>
                <h3 className="mt-4 font-semibold text-foreground">{v.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                  {v.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
