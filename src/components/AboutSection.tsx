import { Link } from "react-router-dom"
import { ArrowRight } from "lucide-react"
import { LeafScatter, MiniFruit, SectionEyebrow } from "@/components/nature"
import { FRUIT_COLOURS } from "@/data/fruit"
import { company, team, values } from "@/data/site"
import { Reveal } from "@/components/Reveal"
import { asset } from "@/lib/asset"

const swatches = ["bg-brand-green-ink", "bg-[#1a6f93]", "bg-brand-raspberry", "bg-[#4d6b1f]"]

function initials(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
}

/** Home-page "About" band: family-run story, values, and the team. */
export function AboutSection() {
  return (
    <section id="about" aria-labelledby="about-heading" className="relative scroll-mt-24 overflow-hidden py-16 sm:py-24">
      <LeafScatter className="-right-2 top-6 w-24" opacity={0.4} />
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-14 [&>*]:min-w-0 px-4 sm:px-8 lg:grid-cols-2 lg:items-start">
        <div>
          <SectionEyebrow>About Green Hygiene</SectionEyebrow>
          <h2 id="about-heading" className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            A family-run team that means business
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            Our growth and good name have come from delivering on what we promise. Every member of our team is
            cherry-picked to make sure that happens — with enthusiasm and follow-through.
          </p>

          <ul className="mt-8 grid gap-3 sm:grid-cols-2" aria-label="Our team">
            {team.map((m, i) => (
              <li key={m.name} className="flex items-center gap-3 rounded-2xl border border-border bg-card p-3">
                <span
                  className={`flex size-11 shrink-0 items-center justify-center rounded-full text-sm font-semibold text-white ${swatches[i % swatches.length]}`}
                  aria-hidden
                >
                  {initials(m.name)}
                </span>
                <span>
                  <span className="block text-sm font-semibold text-foreground">{m.name}</span>
                  <span className="block text-sm text-muted-foreground">{m.role}</span>
                </span>
              </li>
            ))}
          </ul>

          <Link
            to="/about"
            className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand-green-ink underline-offset-4 hover:underline"
          >
            More about us
            <ArrowRight className="size-4" aria-hidden />
          </Link>
        </div>

        <div>
          <ul className="grid gap-5 sm:grid-cols-2">
            {values.map((v, i) => (
              <li key={v.title} className="h-full">
                <Reveal delay={i * 70} className="h-full">
                  <div className="h-full rounded-2xl border border-border bg-card p-6 transition-shadow hover:shadow-lg">
                    <span className="inline-flex size-11 items-center justify-center rounded-2xl bg-secondary">
                      <MiniFruit colour={FRUIT_COLOURS[i % FRUIT_COLOURS.length]} className="h-6 w-5" />
                    </span>
                    <h3 className="mt-4 font-semibold text-foreground">{v.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{v.body}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
          <figure className="mt-5 overflow-hidden rounded-2xl border border-border">
            <img
              src={asset("/brand/cover.jpg")}
              alt="A clean commercial washroom with a row of basins, wall-mounted soap dispensers and a hand dryer"
              width={1920}
              height={620}
              loading="lazy"
              decoding="async"
              className="aspect-[16/7] w-full object-cover"
            />
          </figure>
          <blockquote className="mt-5 rounded-2xl bg-forest p-6 text-white">
            <p className="text-lg font-semibold">“{company.tagline}”</p>
            <p className="mt-1 text-sm text-forest-muted">{company.punch} — washroom hygiene across Cape Town.</p>
          </blockquote>
        </div>
      </div>
    </section>
  )
}
