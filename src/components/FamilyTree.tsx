import { Link } from "react-router-dom"
import { ArrowRight, Phone } from "lucide-react"
import { company, team } from "@/data/site"
import { FRUIT_COLOURS } from "@/data/fruit"
import { MiniFruit, SectionEyebrow } from "@/components/nature"
import { Reveal } from "@/components/Reveal"
import { cn } from "@/lib/utils"

function initials(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
}

const BARK = "bg-gradient-to-b from-[#7a5638] to-[#5a3d27]"

/** A small leaf where a branch meets a twig. */
function Leaf({ className, flip = false }: { className?: string; flip?: boolean }) {
  return (
    <svg viewBox="-12 -32 24 34" className={cn("pointer-events-none absolute h-5 w-4", className)} aria-hidden>
      <path
        d="M0 0 C 9 -6, 12 -19, 0 -30 C -12 -19, -9 -6, 0 0 Z"
        fill="#4faf3e"
        transform={`rotate(${flip ? -40 : 40})`}
      />
    </svg>
  )
}

function Person({
  name,
  role,
  colour,
  lead = false,
}: {
  name: string
  role: string
  colour: string
  lead?: boolean
}) {
  return (
    <div
      className={cn(
        "relative flex items-center gap-4 overflow-hidden rounded-2xl bg-white text-left shadow-lg shadow-black/[0.05] ring-1 ring-border transition-[transform,box-shadow] duration-300 hover:shadow-xl motion-safe:hover:-translate-y-1",
        lead ? "p-5 sm:p-6" : "p-4"
      )}
    >
      {lead && <div className="absolute inset-x-0 top-0 h-1.5 brand-swoosh" aria-hidden />}
      <span
        className={cn(
          "relative flex shrink-0 items-center justify-center rounded-full font-semibold text-white",
          lead ? "size-16 text-xl" : "size-12 text-base"
        )}
        style={{ background: colour }}
        aria-hidden
      >
        {initials(name)}
        <MiniFruit colour={colour} className="absolute -bottom-1 -right-1 h-5 w-4 drop-shadow-[0_0_0_#fff] [filter:drop-shadow(0_0_1.5px_#fff)_drop-shadow(0_0_1.5px_#fff)]" />
      </span>
      <div className="min-w-0">
        <p className={cn("font-semibold text-foreground", lead ? "text-lg" : "")}>{name}</p>
        <p className="text-sm text-brand-green-ink">{role}</p>
      </div>
    </div>
  )
}

/**
 * The team as a family tree: the first person in the CMS team list (the
 * director) at the top, everyone else branching off below.
 */
export function FamilyTree() {
  const [lead, ...family] = team
  if (!lead) return null
  const n = Math.max(1, family.length)
  // darker shades of the fruit colours keep white initials readable (AA)
  const tones = ["#2f7a23", "#1a6f93", "#b81c59", "#4d6b1f"]

  return (
    <section aria-labelledby="family-heading" className="relative overflow-hidden bg-gradient-to-b from-white via-[#f6faf3] to-[#f6faf3] pb-36 pt-12 sm:pb-44 sm:pt-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <SectionEyebrow className="justify-center">Our family tree</SectionEyebrow>
          <h2 id="family-heading" className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            The people behind the promise
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Green Hygiene is a family business. These are the people you&apos;ll speak to, and every one of them can be
            called by name.
          </p>
        </div>

        {/* ── the director, at the top of the tree, in a soft leafy canopy ── */}
        <div className="relative mx-auto mt-24 w-full max-w-sm">
          <svg
            viewBox="0 0 520 260"
            className="pointer-events-none absolute left-1/2 top-1/2 w-[150%] max-w-[560px] -translate-x-1/2 -translate-y-[50%]"
            aria-hidden
          >
            {[
              [120, 150, 70, "#8dc63f", 0.22], [200, 100, 84, "#4faf3e", 0.16], [300, 92, 90, "#8dc63f", 0.2],
              [395, 140, 74, "#4faf3e", 0.16], [260, 160, 110, "#4faf3e", 0.1], [80, 190, 46, "#4faf3e", 0.14],
              [445, 196, 48, "#8dc63f", 0.2],
            ].map(([cx, cy, r, c, o], i) => (
              <circle key={i} cx={cx as number} cy={cy as number} r={r as number} fill={c as string} fillOpacity={o as number} />
            ))}
            {[
              [70, 120, -50], [130, 60, -25], [250, 30, 0], [370, 52, 25], [455, 110, 50], [40, 200, -80], [490, 205, 80],
            ].map(([x, y, r], i) => (
              <path key={`l${i}`} d="M0 0 C 9 -6, 12 -19, 0 -30 C -12 -19, -9 -6, 0 0 Z" fill={i % 2 ? "#4faf3e" : "#8dc63f"} opacity="0.55" transform={`translate(${x} ${y}) rotate(${r})`} />
            ))}
          </svg>
          <Reveal className="relative">
            <Person name={lead.name} role={lead.role} colour={tones[0]} lead />
          </Reveal>
        </div>

        {/* ── wide screens: trunk, a branch across, a twig down to each person ── */}
        <div className="relative mx-auto hidden md:block" aria-hidden>
          <div className={cn("mx-auto h-12 w-2 rounded-b", BARK)} />
          <Leaf className="left-[calc(50%+6px)] top-3" />
          <Leaf className="right-[calc(50%+6px)] top-6" flip />
        </div>
        <ul
          className="relative hidden gap-6 md:grid"
          style={{ gridTemplateColumns: `repeat(${n}, minmax(0, 1fr))` }}
          aria-label={`Team members who work with ${lead.name}`}
        >
          {/* the branch across */}
          <span
            className="absolute top-0 h-2 rounded-full bg-gradient-to-r from-[#5a3d27] via-[#7a5638] to-[#5a3d27]"
            style={{ left: `calc(50% / ${n})`, right: `calc(50% / ${n})` }}
            aria-hidden
          />
          {family.map((m, i) => (
            <li key={m.name} className="relative pt-12">
              <span className={cn("absolute left-1/2 top-0 h-12 w-1.5 -translate-x-1/2 rounded-b", BARK)} aria-hidden />
              <Leaf className={i % 2 ? "left-[calc(50%+4px)] top-4" : "right-[calc(50%+4px)] top-4"} flip={!(i % 2)} />
              <Reveal delay={i * 90}>
                <Person name={m.name} role={m.role} colour={tones[(i + 1) % tones.length]} />
              </Reveal>
            </li>
          ))}
        </ul>

        {/* ── phones: the trunk runs down the left, a twig out to each person ── */}
        <ul className="relative mt-0 space-y-5 pl-10 pt-6 md:hidden" aria-label={`Team members who work with ${lead.name}`}>
          {family.map((m, i) => (
            <li key={m.name} className="relative">
              {/* this person's piece of trunk: from the one above down to their twig */}
              <span
                className={cn(
                  "absolute -left-6 w-1.5 bg-[#6b4a2f]",
                  i === 0 ? "-top-6" : "-top-5",
                  i === family.length - 1 ? "bottom-1/2 rounded-b" : "bottom-0"
                )}
                aria-hidden
              />
              <span className="absolute -left-6 top-1/2 h-1.5 w-6 -translate-y-1/2 rounded-r bg-[#6b4a2f]" aria-hidden />
              <Leaf className="-left-5 top-[calc(50%-22px)]" />
              <Person name={m.name} role={m.role} colour={tones[(i + 1) % tones.length]} />
            </li>
          ))}
        </ul>

        {/* ── closing call to action ── */}
        <div className="relative mt-16 overflow-hidden rounded-[2rem] bg-forest px-6 py-10 text-center text-white sm:px-12">
          <div className="pointer-events-none absolute -right-16 -top-16 size-64 rounded-full bg-brand-green/25 blur-3xl" aria-hidden />
          <div className="relative mx-auto flex max-w-xl flex-col items-center">
            <span className="flex gap-1.5" aria-hidden>
              {FRUIT_COLOURS.map((c) => (
                <MiniFruit key={c} colour={c === "#4cb042" ? "#8dc63f" : c === "#3fa9d6" ? "#5bc2e7" : "#e04a86"} className="h-7 w-6" />
              ))}
            </span>
            <h2 className="mt-4 text-2xl font-semibold tracking-tight sm:text-3xl">Work with a family that means business</h2>
            <p className="mt-2 text-forest-muted">
              Tell us about your premises and we&apos;ll put together a tailored, cost-conscious quote.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <Link
                to="/contact"
                className="inline-flex h-12 items-center gap-2 rounded-full bg-brand-lime px-6 font-semibold text-forest transition-colors hover:bg-[#a3d65a]"
              >
                Request a free quote
                <ArrowRight className="size-4" aria-hidden />
              </Link>
              <a
                href={company.phoneHref}
                className="inline-flex h-12 items-center gap-2 rounded-full border border-white/25 px-5 font-semibold text-white transition-colors hover:border-brand-lime hover:text-brand-lime"
              >
                <Phone className="size-4" aria-hidden />
                {company.phone}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
