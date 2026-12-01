import { ChevronDown, Sparkles } from "lucide-react"
import { hero, landing } from "@/data/site"
import { HeroTree } from "@/components/HeroTree"
import { BasketCard, PicksBar, ShopCard } from "@/components/HeroCards"
import { useTreeIntro } from "@/lib/useTreeIntro"
import { cn } from "@/lib/utils"

/** Sky, sun glow and layered hills the tree stands in. Decorative. */
function HeroScene() {
  return (
    <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden" aria-hidden>
      <div className="absolute inset-0 bg-gradient-to-b from-[#f2f9fc] via-white to-[#f3faef]" />
      <div className="absolute -right-24 -top-24 size-[34rem] rounded-full bg-[radial-gradient(circle,rgba(91,194,231,0.22),transparent_65%)]" />
      <div className="absolute -left-32 top-1/4 size-[28rem] rounded-full bg-[radial-gradient(circle,rgba(141,198,63,0.16),transparent_65%)]" />
      {/* soft clouds */}
      <svg viewBox="0 0 220 90" className="absolute left-[6%] top-[14%] hidden w-56 opacity-90 md:block">
        <path d="M40 74 C 14 74, 8 46, 32 40 C 34 20, 62 12, 78 28 C 90 8, 128 10, 134 36 C 160 28, 186 44, 178 64 C 190 70, 184 82, 168 82 L 46 82 C 40 82, 38 78, 40 74 Z" fill="#fff" />
      </svg>
      <svg viewBox="0 0 220 90" className="absolute right-[8%] top-[34%] hidden w-40 opacity-80 md:block">
        <path d="M40 74 C 14 74, 8 46, 32 40 C 34 20, 62 12, 78 28 C 90 8, 128 10, 134 36 C 160 28, 186 44, 178 64 C 190 70, 184 82, 168 82 L 46 82 C 40 82, 38 78, 40 74 Z" fill="#fff" />
      </svg>
      <svg viewBox="0 0 1440 260" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-[26%] w-full">
        <path d="M0 120 C 220 60, 420 70, 640 110 S 1080 60, 1440 100 L1440 260 L0 260 Z" fill="#e6f3dc" />
        <path d="M0 170 C 260 120, 520 150, 760 160 S 1180 120, 1440 150 L1440 260 L0 260 Z" fill="#d4ebc4" />
        <path d="M0 215 C 300 185, 600 205, 900 200 S 1260 185, 1440 200 L1440 260 L0 260 Z" fill="#c2e2ab" />
      </svg>
      <svg viewBox="0 0 1440 60" preserveAspectRatio="xMidYMax slice" className="absolute inset-x-0 bottom-[3%] hidden h-10 w-full md:block">
        {[120, 260, 330, 470, 1010, 1090, 1230, 1330].map((x, i) => (
          <g key={x} transform={`translate(${x} ${34 + (i % 3) * 6})`}>
            <path d="M0 0 L0 14" stroke="#4faf3e" strokeWidth="2" />
            <circle r="4.5" fill={["#c02060", "#5bc2e7", "#ffffff", "#8dc63f"][i % 4]} />
            <circle r="1.6" fill="#f6d55c" />
          </g>
        ))}
      </svg>
    </div>
  )
}

export function Hero() {
  const { phase, flipRef, skip } = useTreeIntro()
  const intro = phase === "intro"

  return (
    <section
      id="top"
      aria-label="Welcome to Green Hygiene"
      className={cn(
        "relative flex min-h-[calc(100svh-5rem)] flex-col items-center justify-center px-4 pb-14 pt-8 sm:px-6 lg:pb-16 lg:pt-10",
        phase === "done" ? "overflow-hidden" : "overflow-visible"
      )}
    >
      <HeroScene />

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

      {/* intro: the phrase pops up under the centred tree, then hands over to the headline */}
      {phase !== "done" && (
        <p
          className={cn(
            "pointer-events-none fixed inset-x-4 bottom-[13vh] z-[80] text-center text-3xl font-semibold tracking-tight text-foreground transition-opacity duration-500 sm:text-5xl",
            // the pop-in animation would pin opacity, so drop it when fading out
            phase === "intro" ? "intro-caption" : "opacity-0"
          )}
          aria-hidden
        >
          {landing.headlineStart} <span className="text-gradient-brand">{landing.headlineAccent}</span>
        </p>
      )}

      <p
        className={cn(
          "relative z-10 inline-flex items-center gap-2 rounded-full border border-brand-green/30 bg-white/80 px-4 py-1.5 text-sm font-medium text-brand-green-ink backdrop-blur",
          phase === "settle" && "hero-settle"
        )}
      >
        <Sparkles className="size-4" aria-hidden />
        {hero.eyebrow}
      </p>

      <div className={cn("relative z-10 mx-auto mt-4 max-w-3xl text-center", phase === "settle" && "hero-settle")}>
        <h1 className="text-4xl font-semibold leading-[1.05] tracking-tight text-foreground sm:text-5xl lg:text-6xl">
          {landing.headlineStart} <span className="text-gradient-brand">{landing.headlineAccent}</span>
        </h1>
        <p className="mx-auto mt-3 max-w-xl text-base text-muted-foreground sm:text-lg">{landing.subline}</p>
      </div>

      <div className="relative mx-auto mt-4 grid w-full max-w-[1360px] grid-cols-1 items-center gap-6 md:grid-cols-2 xl:mt-2 xl:grid-cols-[minmax(0,1fr)_minmax(0,540px)_minmax(0,1fr)] xl:gap-10 [&>*]:min-w-0">
        {/* the tree: the centrepiece (and the intro's star) */}
        <div className={cn("relative order-1 md:col-span-2 xl:order-2 xl:col-span-1", phase !== "done" ? "z-[70]" : "z-10")}>
          <div ref={flipRef}>
            <HeroTree className="mx-auto w-[min(100%,540px,calc((100svh-19rem)*0.92))] min-w-[280px]" />
          </div>
        </div>
        <BasketCard className={cn("order-2 w-full max-w-md justify-self-center md:justify-self-end xl:order-3 xl:max-w-sm xl:justify-self-start", phase === "settle" && "hero-slide-right")} />
        <ShopCard className={cn("order-3 w-full max-w-md justify-self-center md:justify-self-start xl:order-1 xl:max-w-sm xl:justify-self-end", phase === "settle" && "hero-slide-left")} />
      </div>

      <PicksBar />

      <a
        href="#explore"
        className={cn(
          "absolute bottom-4 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-0.5 text-xs font-medium text-muted-foreground hover:text-brand-green-ink sm:flex",
          phase === "settle" && "hero-settle"
        )}
      >
        Explore
        <ChevronDown className="size-4" aria-hidden />
      </a>
    </section>
  )
}
