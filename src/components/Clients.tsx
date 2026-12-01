import { useState } from "react"
import { Pause, Play } from "lucide-react"
import { clients } from "@/data/site"
import { useReducedMotion } from "@/lib/motion"
import { cn } from "@/lib/utils"
import { HillDivider } from "@/components/nature"

function Item({ name, hidden }: { name: string; hidden?: boolean }) {
  return (
    <li
      aria-hidden={hidden || undefined}
      className="inline-flex shrink-0 items-center gap-10 px-5 text-lg font-semibold tracking-tight text-[#24481c] sm:text-xl"
    >
      {name}
      <svg viewBox="-8 -32 16 34" className="h-4 w-2.5 shrink-0" aria-hidden><path d="M0 0 C 6 -4, 8 -13, 0 -20 C -8 -13, -6 -4, 0 0 Z" fill="#3a8c2c" transform="rotate(35)" /></svg>
    </li>
  )
}

/**
 * Client-name marquee. Text names for now (logos need client sign-off).
 * Pauses on hover/focus and has an explicit pause button (WCAG 2.2.2);
 * with reduced motion it renders as a static, wrapped list.
 */
export function Clients() {
  const reduced = useReducedMotion()
  const [paused, setPaused] = useState(false)

  return (
    <section aria-labelledby="clients-heading" className="relative bg-[#c2e2ab] pb-20 pt-6 sm:pb-24">
      <div className="mx-auto flex max-w-[1440px] items-center justify-center gap-3 px-4 sm:px-8">
        <h2 id="clients-heading" className="text-center text-sm font-semibold text-[#24481c]">
          Trusted by leading South African brands
        </h2>
        {!reduced && (
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-pressed={paused}
            aria-label={paused ? "Play client list scrolling" : "Pause client list scrolling"}
            className="inline-flex size-8 items-center justify-center rounded-full border border-[#24481c]/30 text-[#24481c] hover:bg-white/40"
          >
            {paused ? <Play className="size-3.5" /> : <Pause className="size-3.5" />}
          </button>
        )}
      </div>

      {reduced ? (
        <ul className="mx-auto mt-6 flex max-w-4xl flex-wrap justify-center gap-y-3 px-4">
          {clients.map((c) => (
            <Item key={c} name={c} />
          ))}
        </ul>
      ) : (
        <div
          className="group relative mt-6 overflow-hidden"
          style={{
            maskImage: "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
            WebkitMaskImage: "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
          }}
        >
          {/* two identical halves; the track slides -50% for a seamless loop */}
          <ul
            className={cn(
              "animate-marquee flex w-max group-hover:[animation-play-state:paused] group-focus-within:[animation-play-state:paused]",
              paused && "motion-paused"
            )}
          >
            {[0, 1].map((half) =>
              [...clients, ...clients].map((c, i) => (
                <Item key={`${half}-${i}`} name={c} hidden={half === 1 || i >= clients.length} />
              ))
            )}
          </ul>
        </div>
      )}
      <HillDivider fill="#f6faf3" shape="rolling" />
    </section>
  )
}
