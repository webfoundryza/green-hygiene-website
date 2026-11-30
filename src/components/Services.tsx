import { Link } from "react-router-dom"
import { ArrowRight, Check, Plus } from "lucide-react"
import { services, servicesSection, type Accent } from "@/data/site"
import { Reveal } from "@/components/Reveal"
import { useServiceSelection } from "@/lib/serviceSelection"
import { cn } from "@/lib/utils"

const accentMap: Record<Accent, { ring: string; bg: string; text: string; bar: string }> = {
  green: { ring: "hover:border-brand-green/60", bg: "bg-brand-green/10", text: "text-brand-green-ink", bar: "bg-brand-green" },
  blue: { ring: "hover:border-brand-blue/70", bg: "bg-brand-blue/15", text: "text-[#1a6f93]", bar: "bg-brand-blue" },
  raspberry: { ring: "hover:border-brand-raspberry/50", bg: "bg-brand-raspberry/10", text: "text-brand-raspberry", bar: "bg-brand-raspberry" },
  lime: { ring: "hover:border-brand-lime/70", bg: "bg-brand-lime/20", text: "text-brand-green-ink", bar: "bg-brand-lime" },
}

export function Services() {
  const { has, toggle, selected } = useServiceSelection()

  return (
    <section id="services" aria-labelledby="services-heading" className="scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-brand-green-ink">
            {servicesSection.eyebrow}
          </p>
          <h2 id="services-heading" className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            {servicesSection.title}
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">{servicesSection.intro}</p>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <h3 className="text-xl font-semibold text-foreground">{servicesSection.addTitle}</h3>
            <p className="mt-1 text-sm text-muted-foreground">{servicesSection.addIntro}</p>
          </div>
        </div>

        <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => {
            const a = accentMap[s.accent]
            const added = has(s.title)
            return (
              <li key={s.title} className="h-full">
                <Reveal delay={i * 60} className="h-full">
                  <article
                    className={cn(
                      "group relative flex h-full flex-col overflow-hidden rounded-2xl border bg-card p-6 transition-[transform,box-shadow,border-color] duration-300 hover:shadow-xl motion-safe:hover:-translate-y-1.5",
                      added ? "border-brand-green-ink/60 ring-1 ring-brand-green-ink/30" : "border-border",
                      a.ring
                    )}
                  >
                    <span className={cn("absolute inset-x-0 top-0 h-1 origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100", a.bar)} aria-hidden />
                    <div className={cn("inline-flex size-12 items-center justify-center rounded-xl transition-transform duration-300 motion-safe:group-hover:scale-110", a.bg, a.text)}>
                      <s.icon className="size-6" aria-hidden />
                    </div>
                    <h4 className="mt-5 text-lg font-semibold text-foreground">{s.title}</h4>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{s.blurb}</p>
                    <button
                      type="button"
                      onClick={() => toggle(s.title)}
                      aria-pressed={added}
                      className={cn(
                        "mt-5 inline-flex h-10 items-center justify-center gap-2 self-start rounded-full border px-4 text-sm font-semibold transition-colors",
                        added
                          ? "border-brand-green-ink bg-brand-green-ink text-white hover:bg-[#276a1d]"
                          : "border-border text-foreground hover:border-brand-green-ink hover:text-brand-green-ink"
                      )}
                    >
                      {added ? <Check className="size-4" aria-hidden /> : <Plus className="size-4" aria-hidden />}
                      {added ? "Added to request" : "Add to request"}
                      <span className="sr-only">: {s.title}</span>
                    </button>
                  </article>
                </Reveal>
              </li>
            )
          })}
        </ul>

        <div
          className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl border border-border bg-secondary/50 px-5 py-4 sm:flex-row sm:items-center"
          aria-live="polite"
        >
          <p className="text-sm text-foreground">
            {selected.length === 0 ? (
              "No services added yet — you can also just tell us what you need."
            ) : (
              <>
                <span className="font-semibold">{selected.length}</span>{" "}
                {selected.length === 1 ? "service" : "services"} added: {selected.join(", ")}
              </>
            )}
          </p>
          <Link
            to={{ pathname: "/", hash: "#contact" }}
            className="inline-flex h-11 shrink-0 items-center gap-2 rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-[#276a1d]"
          >
            Request a service
            <ArrowRight className="size-4" aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  )
}
