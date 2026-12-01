import { team } from "@/data/site"
import { Reveal } from "@/components/Reveal"

// darker tints of the brand colours so white initials stay readable (AA)
const swatches = ["bg-brand-green-ink", "bg-[#1a6f93]", "bg-brand-raspberry", "bg-[#4d6b1f]"]

function initials(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
}

export function Team() {
  return (
    <section id="team" className="scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-brand-green-ink">
            The people
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Meet the team behind the promise
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Real people you can call by name — that's the family-run difference.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {team.map((m, i) => (
            <Reveal key={m.name} delay={i * 80} className="h-full">
              <div className="h-full rounded-2xl border border-border bg-card p-6 text-center transition-[transform,box-shadow] hover:shadow-lg motion-safe:hover:-translate-y-1">
                <div
                  className={`mx-auto flex size-16 items-center justify-center rounded-full text-lg font-semibold text-white ${swatches[i % swatches.length]}`}
                >
                  {initials(m.name)}
                </div>
                <h3 className="mt-4 font-semibold text-foreground">{m.name}</h3>
                <p className="mt-0.5 text-sm text-brand-green-ink">{m.role}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
