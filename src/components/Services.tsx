import { Link } from "react-router-dom"
import { ArrowRight, Check, Plus } from "lucide-react"
import { services, servicesSection, type Accent, type Service } from "@/data/site"
import { useInView } from "@/lib/useInView"
import { useReducedMotion } from "@/lib/motion"
import { useScrollProgress } from "@/lib/useScrollProgress"
import { useServiceSelection } from "@/lib/serviceSelection"
import { cn } from "@/lib/utils"

const accentMap: Record<Accent, { leaf: string; bg: string; text: string; ring: string }> = {
  green: { leaf: "#4faf3e", bg: "bg-brand-green/10", text: "text-brand-green-ink", ring: "hover:border-brand-green/60" },
  blue: { leaf: "#5bc2e7", bg: "bg-brand-blue/15", text: "text-[#1a6f93]", ring: "hover:border-brand-blue/70" },
  raspberry: { leaf: "#c02060", bg: "bg-brand-raspberry/10", text: "text-brand-raspberry", ring: "hover:border-brand-raspberry/50" },
  lime: { leaf: "#8dc63f", bg: "bg-brand-lime/20", text: "text-brand-green-ink", ring: "hover:border-brand-lime/70" },
}

const LEAF = "M0 0 C 15 -9, 19 -30, 0 -46 C -19 -30, -15 -9, 0 0 Z"

/** One service growing off the trunk: branch, leaf node, card. */
function ServiceBranch({ s, index }: { s: Service; index: number }) {
  const { has, toggle } = useServiceSelection()
  const reduced = useReducedMotion()
  const { ref, inView } = useInView<HTMLLIElement>(0.8)
  const a = accentMap[s.accent]
  const added = has(s.title)
  const right = index % 2 === 1 // desktop: alternate sides of the trunk

  return (
    <li
      ref={ref}
      className={cn(
        // rows overlap on desktop (-mt-24), so the row itself must not catch
        // clicks meant for the card above; only the card is interactive
        "pointer-events-none relative pl-16 lg:grid lg:grid-cols-2 lg:pl-0",
        index > 0 && "lg:-mt-24",
        (inView || reduced) && "is-in"
      )}
    >
      {/* leaf node on the trunk */}
      <div
        className="absolute left-6 top-7 z-10 -translate-x-1/2 lg:left-1/2"
        aria-hidden
      >
        <svg viewBox="-24 -52 48 56" className="branch-node size-12 drop-shadow-sm" style={{ transitionDelay: "120ms" }}>
          <circle cx="0" cy="-20" r="22" fill="white" stroke="#e3ebe2" strokeWidth="2" />
          <g transform="translate(0 -2) scale(0.62)">
            <path d={LEAF} fill={a.leaf} />
            <path d="M0 -4 L0 -40" stroke="#fff" strokeOpacity="0.5" strokeWidth="2.4" strokeLinecap="round" />
          </g>
        </svg>
      </div>

      {/* branch from trunk to card */}
      <svg
        viewBox="0 0 100 40"
        preserveAspectRatio="none"
        className={cn(
          "absolute top-[33px] h-10 w-10 lg:w-[calc(50%-2.75rem)]",
          "left-6 lg:left-auto",
          right ? "lg:left-1/2" : "lg:right-1/2 lg:-scale-x-100"
        )}
        aria-hidden
      >
        <path
          d="M0 22 C 30 22, 55 8, 100 10"
          pathLength={1}
          fill="none"
          stroke={a.leaf}
          strokeWidth="3"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
          className="branch-line"
        />
      </svg>

      <article
        className={cn(
          "group pointer-events-auto relative flex flex-col rounded-2xl border bg-card p-6 shadow-sm transition-[transform,box-shadow,border-color,opacity] duration-500 hover:shadow-xl motion-safe:hover:-translate-y-1.5",
          right ? "lg:col-start-2 lg:ml-14" : "lg:col-start-1 lg:mr-14",
          added ? "border-brand-green-ink/60 ring-1 ring-brand-green-ink/30" : "border-border",
          a.ring,
          !reduced && (inView ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0")
        )}
      >
        <div className="flex items-start gap-4">
          <div
            className={cn(
              "inline-flex size-12 shrink-0 items-center justify-center rounded-xl transition-transform duration-300 motion-safe:group-hover:rotate-[-6deg] motion-safe:group-hover:scale-110",
              a.bg,
              a.text
            )}
          >
            <s.icon className="size-6" aria-hidden />
          </div>
          <div className="min-w-0">
            <h4 className="text-lg font-semibold text-foreground">{s.title}</h4>
            <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{s.blurb}</p>
          </div>
        </div>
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
    </li>
  )
}

export function Services() {
  const { selected } = useServiceSelection()
  const trunk = useScrollProgress<HTMLDivElement>(0.7)

  return (
    <section id="services" aria-labelledby="services-heading" className="scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-brand-green-ink">{servicesSection.eyebrow}</p>
          <h2 id="services-heading" className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            {servicesSection.title}
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">{servicesSection.intro}</p>
          <h3 className="mt-8 text-xl font-semibold text-foreground">{servicesSection.addTitle}</h3>
          <p className="mt-1 text-sm text-muted-foreground">{servicesSection.addIntro}</p>
        </div>

        {/* the trunk: grows down the page as you scroll */}
        <div ref={trunk} className="relative mt-12">
          <div className="absolute bottom-0 left-6 top-0 w-1 -translate-x-1/2 rounded-full bg-border lg:left-1/2" aria-hidden>
            <div className="trunk-fill size-full rounded-full bg-gradient-to-b from-brand-green-ink via-brand-green to-brand-lime" />
          </div>
          <ol className="relative space-y-8 lg:space-y-0 lg:pb-4">
            {services.map((s, i) => (
              <ServiceBranch key={s.title} s={s} index={i} />
            ))}
          </ol>
        </div>

        <div
          className="mt-12 flex flex-col items-start justify-between gap-4 rounded-2xl border border-border bg-secondary/50 px-5 py-4 sm:flex-row sm:items-center"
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
