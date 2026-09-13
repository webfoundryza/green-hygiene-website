import { Card, CardContent } from "@/components/ui/card"
import { services, type Service } from "@/data/site"
import { Reveal } from "@/components/Reveal"

const accentMap: Record<
  Service["accent"],
  { ring: string; bg: string; text: string }
> = {
  green: {
    ring: "group-hover:border-brand-green/50",
    bg: "bg-brand-green/10",
    text: "text-brand-green-deep",
  },
  blue: {
    ring: "group-hover:border-brand-blue/50",
    bg: "bg-brand-blue/15",
    text: "text-brand-blue",
  },
  raspberry: {
    ring: "group-hover:border-brand-raspberry/50",
    bg: "bg-brand-raspberry/10",
    text: "text-brand-raspberry",
  },
  lime: {
    ring: "group-hover:border-brand-lime/60",
    bg: "bg-brand-lime/20",
    text: "text-brand-green-deep",
  },
}

export function Services() {
  return (
    <section id="services" className="scroll-mt-20 py-20 sm:py-28">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-brand-green-deep">
            What we do
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Complete washroom hygiene, handled
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            One reliable partner for every part of your hygiene programme —
            tailored to your premises and your budget.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => {
            const a = accentMap[s.accent]
            return (
              <Reveal key={s.title} delay={i * 70} className="h-full">
                <Card
                  className={`group h-full border-border transition-all hover:-translate-y-1 hover:shadow-lg ${a.ring}`}
                >
                <CardContent className="px-6">
                  <div
                    className={`inline-flex size-12 items-center justify-center rounded-xl ${a.bg} ${a.text}`}
                  >
                    <s.icon className="size-6" />
                  </div>
                  <h3 className="mt-5 text-lg font-semibold text-foreground">
                    {s.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {s.blurb}
                  </p>
                </CardContent>
                </Card>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
