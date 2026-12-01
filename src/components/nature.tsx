// Shared "orchard" decorations that tie the rest of the page to the hero tree.
import { EMBLEM_PATHS } from "@/data/emblem"
import { cn } from "@/lib/utils"

/** A small solid-colour Green Hygiene emblem: the fruit from the tree. */
export function MiniFruit({ colour, className }: { colour: string; className?: string }) {
  return (
    <svg viewBox="0 0 68 80" className={className} aria-hidden>
      {EMBLEM_PATHS.map((p) => (
        <path key={p.name} d={p.d} fill={colour} />
      ))}
    </svg>
  )
}

/** Section eyebrow with a little sprouting seedling. */
export function SectionEyebrow({
  children,
  className,
  tone = "light",
}: {
  children: React.ReactNode
  className?: string
  tone?: "light" | "dark"
}) {
  return (
    <p
      className={cn(
        "inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wider",
        tone === "dark" ? "text-brand-lime" : "text-brand-green-ink",
        className
      )}
    >
      <svg viewBox="0 0 24 24" className="size-5" aria-hidden>
        <path d="M12 21 V11" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <path d="M12 13 C 12 8, 8 5, 3.5 5.5 C 3.5 10, 7 13, 12 13 Z" fill={tone === "dark" ? "#8dc63f" : "#4faf3e"} />
        <path d="M12 11 C 12 6.5, 15.5 3.5, 20.5 4 C 20.5 8.5, 17 11, 12 11 Z" fill={tone === "dark" ? "#b6dd84" : "#8dc63f"} />
      </svg>
      {children}
    </p>
  )
}

const HILL_PATHS = {
  soft: "M0 40 C 240 0, 480 10, 720 34 S 1200 6, 1440 30 L1440 80 L0 80 Z",
  rolling: "M0 30 C 200 70, 420 0, 720 36 S 1180 70, 1440 22 L1440 80 L0 80 Z",
}

/**
 * A rolling-hill edge in `fill` colour, placed at the top or bottom of a
 * section to flow into the next one's background.
 */
export function HillDivider({
  fill,
  position = "bottom",
  shape = "soft",
  className,
}: {
  fill: string
  position?: "top" | "bottom"
  shape?: keyof typeof HILL_PATHS
  className?: string
}) {
  return (
    <svg
      viewBox="0 0 1440 80"
      preserveAspectRatio="none"
      className={cn(
        "pointer-events-none absolute inset-x-0 h-12 w-full sm:h-16 lg:h-20",
        position === "bottom" ? "bottom-[-1px]" : "top-[-1px] rotate-180",
        className
      )}
      aria-hidden
    >
      <path d={HILL_PATHS[shape]} fill={fill} />
    </svg>
  )
}

const LEAF = "M0 0 C 9 -6, 12 -19, 0 -30 C -12 -19, -9 -6, 0 0 Z"

/** A few drifting-looking (static) leaves for section corners. */
export function LeafScatter({
  className,
  leaves = [
    { x: 20, y: 30, r: -30, s: 1, c: "#8dc63f" },
    { x: 56, y: 18, r: 25, s: 0.7, c: "#4faf3e" },
    { x: 40, y: 64, r: 70, s: 0.85, c: "#3a8c2c" },
  ],
  opacity = 0.5,
}: {
  className?: string
  leaves?: { x: number; y: number; r: number; s: number; c: string }[]
  opacity?: number
}) {
  return (
    <svg viewBox="0 0 80 80" className={cn("pointer-events-none absolute", className)} style={{ opacity }} aria-hidden>
      {leaves.map((l, i) => (
        <g key={i} transform={`translate(${l.x} ${l.y}) rotate(${l.r}) scale(${l.s})`}>
          <path d={LEAF} fill={l.c} />
          <path d="M0 -3 L0 -26" stroke="#fff" strokeOpacity="0.4" strokeWidth="1.4" strokeLinecap="round" />
        </g>
      ))}
    </svg>
  )
}
