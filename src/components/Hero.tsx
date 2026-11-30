import { Link } from "react-router-dom"
import { ArrowRight, Phone, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { company, hero, stats } from "@/data/site"
import { CountUp } from "@/components/CountUp"
import { RotatingWord } from "@/components/RotatingWord"
import { HeroTree } from "@/components/HeroTree"
import { TreeSign } from "@/components/TreeSign"
import { useTreeIntro } from "@/lib/useTreeIntro"
import { cn } from "@/lib/utils"
import { useParallax } from "@/lib/useParallax"

export function Hero() {
  const blobs = useParallax<HTMLDivElement>(0.25)
  const photo = useParallax<HTMLDivElement>(-0.05)
  const words = hero.rotatingWords.length ? hero.rotatingWords : ["more than clean"]
  const { phase, flipRef, skip } = useTreeIntro()
  const intro = phase === "intro"

  return (
    <section
      id="top"
      className={cn("relative", phase === "done" ? "overflow-hidden" : "overflow-visible")}
      aria-labelledby="hero-heading"
    >
      {/* intro backdrop: plain stage for the tree, fades away as it zooms out */}
      {phase !== "done" && (
        <div
          className={cn(
            "fixed inset-0 z-[60] bg-background transition-opacity duration-700",
            phase === "settle" ? "pointer-events-none opacity-0" : "opacity-100"
          )}
          onClick={skip}
          data-intro-backdrop
          aria-hidden
        >
          <div className="absolute left-1/2 top-1/2 size-[90vmin] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(141,198,63,0.18),rgba(91,194,231,0.06)_55%,transparent_70%)]" />
        </div>
      )}
      {intro && (
        <button
          type="button"
          onClick={skip}
          className="fixed bottom-6 left-1/2 z-[80] -translate-x-1/2 rounded-full border border-border bg-background/90 px-4 py-2 text-sm font-medium text-muted-foreground shadow-sm backdrop-blur hover:text-foreground"
        >
          Skip intro
        </button>
      )}

      {/* soft brand wash background (parallax) */}
      <div ref={blobs} className="pointer-events-none absolute inset-0 -z-10 will-change-transform" aria-hidden>
        <div className="absolute -left-24 -top-32 size-96 rounded-full bg-brand-green/20 blur-3xl" />
        <div className="absolute right-0 top-10 size-96 rounded-full bg-brand-blue/20 blur-3xl" />
        <div className="absolute bottom-0 left-1/3 size-80 rounded-full bg-brand-raspberry/10 blur-3xl" />
      </div>

      <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-12 [&>*]:min-w-0 px-4 pb-16 pt-10 sm:px-8 sm:pt-14 lg:grid-cols-[1.05fr_1fr] lg:pb-24 lg:pt-20">
        <div className={phase === "settle" ? "hero-settle" : undefined}>
          <span className="inline-flex items-center gap-2 rounded-full border border-brand-green/30 bg-brand-green/10 px-4 py-1.5 text-sm font-medium text-brand-green-ink">
            <Sparkles className="size-4" aria-hidden />
            {hero.eyebrow}
          </span>

          <h1
            id="hero-heading"
            className="mt-6 text-[2.5rem] font-semibold leading-[1.05] tracking-tight text-foreground sm:text-5xl lg:text-[4rem]"
          >
            <span className="sr-only">
              {hero.headlineStart} {words.join(", ")}.
            </span>
            <span aria-hidden>{hero.headlineStart} </span>
            <RotatingWord words={words} className="text-gradient-brand" />
            <span aria-hidden>.</span>
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
            {hero.intro}
          </p>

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
            <Button
              render={<Link to="/shop" />}
              nativeButton={false}
              size="lg"
              variant="outline"
              className="h-12 rounded-full px-6 text-base"
            >
              {hero.secondaryCta}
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

        {/* visual: the growing hygiene tree */}
        <div className="relative">
          <div ref={photo} className={cn("will-change-transform", phase !== "done" && "relative z-[70]")}>
            <div ref={flipRef}>
              <HeroTree className="mx-auto max-w-[560px]">
                <TreeSign onNavigate={phase === "intro" ? skip : undefined} />
              </HeroTree>
            </div>
          </div>

          <dl className={cn("relative mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4", phase === "settle" && "hero-settle")}>
            {stats.map((s) => (
              <div
                key={s.label}
                className="rounded-2xl border border-border bg-card/95 px-3 py-3 text-center backdrop-blur"
              >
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
