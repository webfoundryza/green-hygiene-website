import { useEffect, useState } from "react"
import { Droplets, Info, Pause, Play } from "lucide-react"
import { liveRefill } from "@/data/site"
import { useReducedMotion } from "@/lib/motion"
import { cn } from "@/lib/utils"

const bubbles = [
  { left: "18%", size: 10, dur: "3.4s", delay: "0s" },
  { left: "32%", size: 6, dur: "4.1s", delay: "0.8s" },
  { left: "47%", size: 12, dur: "3.8s", delay: "1.6s" },
  { left: "61%", size: 7, dur: "3.2s", delay: "0.4s" },
  { left: "74%", size: 9, dur: "4.4s", delay: "2.1s" },
  { left: "84%", size: 5, dur: "3.6s", delay: "1.2s" },
]

/**
 * Decorative "refill run" card with rising foam bubbles.
 *
 * ILLUSTRATIVE ONLY. The numbers are fixed sample values, not live dispenser
 * data; the badge and caption (editable in the CMS) say so on the card.
 */
export function LiveRefillCard({ className }: { className?: string }) {
  const reduced = useReducedMotion()
  const [paused, setPaused] = useState(false)
  // sample fill animation: 18% → 92% once on mount (static with reduced motion)
  const [level, setLevel] = useState(18)
  useEffect(() => {
    const t = setTimeout(() => setLevel(92), 300)
    return () => clearTimeout(t)
  }, [])
  const shownLevel = reduced ? 92 : level

  return (
    <figure
      className={cn(
        "relative overflow-hidden rounded-3xl border border-white/10 bg-forest-2 p-5 text-white shadow-2xl shadow-black/30 sm:p-6",
        className
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-lime/40 bg-brand-lime/10 px-2.5 py-0.5 text-xs font-semibold uppercase tracking-wider text-brand-lime">
            <Info className="size-3" aria-hidden />
            {liveRefill.badge}
          </span>
          <p className="mt-3 text-lg font-semibold">{liveRefill.title}</p>
          <p className="text-sm text-forest-muted">{liveRefill.subtitle}</p>
        </div>
        {!reduced && (
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            className="inline-flex size-9 shrink-0 items-center justify-center rounded-full border border-white/20 text-white/90 transition-colors hover:bg-white/10"
            aria-label={paused ? "Play animation" : "Pause animation"}
            aria-pressed={paused}
          >
            {paused ? <Play className="size-4" /> : <Pause className="size-4" />}
          </button>
        )}
      </div>

      <div className="mt-5 grid grid-cols-[96px_1fr] items-end gap-5">
        {/* tank */}
        <div
          className={cn(
            "relative h-44 overflow-hidden rounded-2xl border-2 border-white/25 bg-white/5",
            paused && "motion-paused"
          )}
          aria-hidden
        >
          <div
            className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-brand-blue/70 via-brand-blue/45 to-white/70 transition-[height] duration-[1600ms] ease-out motion-reduce:transition-none"
            style={{ height: `${shownLevel}%` }}
          >
            <div className="animate-foam absolute -top-2 left-[-10%] h-4 w-[120%] rounded-[50%] bg-white/80 blur-[1px]" />
          </div>
          {bubbles.map((b, i) => (
            <span
              key={i}
              className="animate-bubble absolute bottom-2 rounded-full border border-white/70 bg-white/40"
              style={
                {
                  left: b.left,
                  width: b.size,
                  height: b.size,
                  "--bubble-dur": b.dur,
                  "--bubble-delay": b.delay,
                } as React.CSSProperties
              }
            />
          ))}
        </div>

        {/* sample readout */}
        <dl className="space-y-3 text-sm">
          <div>
            <dt className="text-forest-muted">Sample foam level</dt>
            <dd className="text-2xl font-semibold tabular-nums text-brand-lime">
              {shownLevel}%
            </dd>
          </div>
          <div className="flex items-center gap-2">
            <Droplets className="size-4 text-brand-blue" aria-hidden />
            <dt className="sr-only">Sample refill size</dt>
            <dd>1100ml antibacterial foam refill</dd>
          </div>
          <div>
            <dt className="text-forest-muted">Example: shots per refill</dt>
            <dd className="font-medium">up to 2 750</dd>
          </div>
        </dl>
      </div>

      <figcaption className="mt-5 border-t border-white/10 pt-3 text-xs leading-relaxed text-forest-muted">
        {liveRefill.caption}
      </figcaption>
    </figure>
  )
}
