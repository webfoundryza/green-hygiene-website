import { useEffect, useRef, useState } from "react"
import { Pause, Play } from "lucide-react"
import { services, type Accent } from "@/data/site"
import { EMBLEM_PATHS, EMBLEM_VIEWBOX } from "@/data/emblem"
import { useReducedMotion } from "@/lib/motion"
import { cn } from "@/lib/utils"

// ── Geometry (viewBox 560 × 600) ────────────────────────────────────────────
// One trunk, six branches — one per service, each bearing a soap-drop "fruit"
// in that service's accent colour. Purely decorative: the services are listed
// properly (and accessibly) in the Services section.

const TRUNK = "M280 572 C 285 505, 272 440, 280 372 S 282 282, 280 244"

type Branch = { d: string; start: number; end: [number, number]; side: "l" | "r" }
const BRANCHES: Branch[] = [
  { d: "M280 446 C 236 436, 176 418, 126 384", start: 446, end: [126, 384], side: "l" },
  { d: "M281 424 C 328 414, 398 398, 444 362", start: 424, end: [444, 362], side: "r" },
  { d: "M280 372 C 242 352, 186 318, 148 272", start: 372, end: [148, 272], side: "l" },
  { d: "M281 352 C 322 332, 386 300, 420 252", start: 352, end: [420, 252], side: "r" },
  { d: "M280 300 C 262 268, 226 222, 202 172", start: 300, end: [202, 172], side: "l" },
  { d: "M281 290 C 300 252, 342 210, 366 162", start: 290, end: [366, 162], side: "r" },
]

// leaf: base at (0,0), tip at (0,-46)
// Emblem drawn from vector paths (src/data/emblem.ts, 68 × 80 artboard).
const EMBLEM_W = 94
const EMBLEM_H = (EMBLEM_W / EMBLEM_VIEWBOX.width) * EMBLEM_VIEWBOX.height

const LEAF = "M0 0 C 15 -9, 19 -30, 0 -46 C -19 -30, -15 -9, 0 0 Z"
const LEAF_COLOURS = ["#4faf3e", "#8dc63f", "#3a8c2c", "#6cbf45", "#2f7a23"]

const FRUIT: Record<Accent, string> = {
  green: "#4faf3e",
  blue: "#5bc2e7",
  raspberry: "#c02060",
  lime: "#8dc63f",
}

type Leaf = { x: number; y: number; r: number; s: number; c: string; d: number }

// Leaves clustered around each branch tip + a crown at the trunk top.
const LEAVES: Leaf[] = (() => {
  const out: Leaf[] = []
  const clusters: { at: [number, number]; angles: number[]; t: number }[] = [
    ...BRANCHES.map((b, i) => ({
      at: b.end,
      angles: b.side === "l" ? [-80, -40, -5, 30] : [80, 40, 5, -30],
      t: 1.15 + i * 0.12,
    })),
    { at: [280, 252], angles: [-78, -48, 48, 78], t: 1.9 },
  ]
  clusters.forEach((c, ci) =>
    c.angles.forEach((a, ai) =>
      out.push({
        x: c.at[0],
        y: c.at[1],
        r: a,
        s: 0.75 + ((ci + ai) % 3) * 0.15,
        c: LEAF_COLOURS[(ci * 2 + ai) % LEAF_COLOURS.length],
        d: c.t + ai * 0.07,
      })
    )
  )
  // a few leaves along the branches
  BRANCHES.forEach((b, i) => {
    const [ex, ey] = b.end
    out.push({
      x: (280 + ex) / 2,
      y: (b.start + ey) / 2 - 6,
      r: b.side === "l" ? -55 : 55,
      s: 0.6,
      c: LEAF_COLOURS[(i + 1) % LEAF_COLOURS.length],
      d: 1 + i * 0.1,
    })
  })
  return out
})()

// soft foliage masses behind the leaves (back → front)
const CANOPY = [
  { cx: 168, cy: 330, r: 74, c: "#8dc63f", o: 0.22, d: 1.0 },
  { cx: 404, cy: 318, r: 78, c: "#8dc63f", o: 0.22, d: 1.05 },
  { cx: 196, cy: 222, r: 82, c: "#4faf3e", o: 0.18, d: 1.15 },
  { cx: 372, cy: 210, r: 84, c: "#4faf3e", o: 0.18, d: 1.2 },
  { cx: 282, cy: 168, r: 86, c: "#8dc63f", o: 0.24, d: 1.3 },
  { cx: 282, cy: 272, r: 104, c: "#4faf3e", o: 0.12, d: 1.1 },
]

const ROOTS = [
  "M280 572 C 250 580, 214 584, 178 596",
  "M280 572 C 310 580, 352 586, 392 594",
  "M280 572 C 268 584, 252 592, 236 600",
  "M280 572 C 296 586, 316 594, 334 600",
]

const BUBBLES = [
  { x: 168, y: 250, r: 5, dur: "4.2s", delay: "2.6s" },
  { x: 404, y: 236, r: 7, dur: "5s", delay: "3.2s" },
  { x: 182, y: 330, r: 4, dur: "3.8s", delay: "3.8s" },
  { x: 392, y: 300, r: 6, dur: "4.6s", delay: "2.9s" },
  { x: 452, y: 170, r: 5, dur: "4.4s", delay: "4.1s" },
]

export function HeroTree({ className }: { className?: string }) {
  const reduced = useReducedMotion()
  const [paused, setPaused] = useState(false)
  const wrapRef = useRef<HTMLDivElement>(null)
  const tiltRef = useRef<SVGGElement>(null)

  // Canopy leans gently toward the pointer (fine pointers only).
  useEffect(() => {
    const wrap = wrapRef.current
    const g = tiltRef.current
    if (!wrap || !g || reduced || paused || !window.matchMedia("(pointer: fine)").matches) return
    let target = 0
    let current = 0
    let frame = 0
    const tick = () => {
      current += (target - current) * 0.08
      g.style.transform = `rotate(${current.toFixed(3)}deg)`
      frame = Math.abs(target - current) > 0.01 ? requestAnimationFrame(tick) : 0
    }
    const onMove = (e: PointerEvent) => {
      const r = wrap.getBoundingClientRect()
      target = ((e.clientX - r.left) / r.width - 0.5) * 5 // ±2.5deg
      if (!frame) frame = requestAnimationFrame(tick)
    }
    const onLeave = () => {
      target = 0
      if (!frame) frame = requestAnimationFrame(tick)
    }
    wrap.addEventListener("pointermove", onMove)
    wrap.addEventListener("pointerleave", onLeave)
    return () => {
      wrap.removeEventListener("pointermove", onMove)
      wrap.removeEventListener("pointerleave", onLeave)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [reduced, paused])

  const labelled = services.slice(0, BRANCHES.length)

  return (
    <div ref={wrapRef} className={cn("relative select-none", className)}>
      <svg
        viewBox="0 0 560 600"
        className={cn("block h-auto w-full overflow-visible", paused && "motion-paused")}
        aria-hidden
        focusable="false"
      >
        <defs>
          <linearGradient id="gh-trunk" x1="0" y1="1" x2="0" y2="0">
            <stop offset="0" stopColor="#163a20" />
            <stop offset="1" stopColor="#2f7a23" />
          </linearGradient>
          <radialGradient id="gh-glow" cx="50%" cy="45%" r="50%">
            <stop offset="0" stopColor="#8dc63f" stopOpacity="0.32" />
            <stop offset="0.55" stopColor="#5bc2e7" stopOpacity="0.12" />
            <stop offset="1" stopColor="#5bc2e7" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="gh-halo" cx="50%" cy="50%" r="50%">
            <stop offset="0" stopColor="#fff" stopOpacity="0.95" />
            <stop offset="0.6" stopColor="#fff" stopOpacity="0.6" />
            <stop offset="1" stopColor="#fff" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="gh-shine" cx="35%" cy="35%" r="65%">
            <stop offset="0" stopColor="#fff" stopOpacity="0.85" />
            <stop offset="0.35" stopColor="#fff" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* canopy glow + ground */}
        <circle cx="280" cy="290" r="250" fill="url(#gh-glow)" />
        <ellipse cx="280" cy="578" rx="170" ry="14" fill="#0f2a17" opacity="0.08" />

        {/* roots */}
        <g fill="none" stroke="#2f7a23" strokeWidth="3" strokeLinecap="round" opacity="0.45">
          {ROOTS.map((d, i) => (
            <path key={d} d={d} pathLength={1} className="tree-draw" style={{ "--d": `${0.1 + i * 0.08}s`, "--dur": "0.8s" } as React.CSSProperties} />
          ))}
        </g>

        <g className="canopy-sway">
          <g ref={tiltRef} style={{ transformBox: "view-box", transformOrigin: "280px 572px" }}>
            {/* foliage masses */}
            {CANOPY.map((b, i) => (
              <circle
                key={i}
                cx={b.cx}
                cy={b.cy}
                r={b.r}
                fill={b.c}
                fillOpacity={b.o}
                className="blob-pop"
                style={{ "--d": `${b.d}s` } as React.CSSProperties}
              />
            ))}

            {/* trunk */}
            <path d={TRUNK} pathLength={1} fill="none" stroke="url(#gh-trunk)" strokeWidth="20" strokeLinecap="round" className="tree-draw" style={{ "--d": "0.15s", "--dur": "1s" } as React.CSSProperties} />

            {/* branches */}
            <g fill="none" stroke="#2f7a23" strokeLinecap="round">
              {BRANCHES.map((b, i) => (
                <path
                  key={b.d}
                  d={b.d}
                  pathLength={1}
                  strokeWidth={9 - Math.floor(i / 2) * 1.5}
                  className="tree-draw"
                  style={{ "--d": `${0.6 + i * 0.12}s`, "--dur": "0.75s" } as React.CSSProperties}
                />
              ))}
            </g>

            {/* leaves */}
            {LEAVES.map((l, i) => (
              <g key={i} transform={`translate(${l.x} ${l.y}) rotate(${l.r}) scale(${l.s})`}>
                <g className="leaf-pop" style={{ "--d": `${l.d}s` } as React.CSSProperties}>
                  <path d={LEAF} fill={l.c} />
                  <path d="M0 -4 L0 -40" stroke="#fff" strokeOpacity="0.35" strokeWidth="1.6" strokeLinecap="round" />
                </g>
              </g>
            ))}

            {/* soap-drop fruit, one per service */}
            {BRANCHES.map((b, i) => {
              const accent = labelled[i]?.accent ?? "green"
              const [x, y] = b.end
              return (
                <g key={`f${i}`} transform={`translate(${x + (b.side === "l" ? 6 : -6)} ${y + 12})`}>
                  <g className="fruit-drop" style={{ "--d": `${1.9 + i * 0.1}s` } as React.CSSProperties}>
                    <path d="M0 0 L0 8" stroke="#2f7a23" strokeWidth="2.5" strokeLinecap="round" />
                    <path d="M0 8 C 7 17, 13 24, 13 30 A13 13 0 1 1 -13 30 C -13 24, -7 17, 0 8 Z" fill={FRUIT[accent]} />
                    <path d="M0 8 C 7 17, 13 24, 13 30 A13 13 0 1 1 -13 30 C -13 24, -7 17, 0 8 Z" fill="url(#gh-shine)" />
                  </g>
                </g>
              )
            })}

            {/* the crowning fruit: the Green Hygiene emblem, as vector paths (crisp at any size) */}
            <g className="crown-fruit">
              <circle cx="280" cy="196" r="68" fill="url(#gh-halo)" className="blob-pop" style={{ "--d": "2.5s" } as React.CSSProperties} />
              <g className="fruit-drop" style={{ "--d": "2.65s" } as React.CSSProperties}>
                <g transform={`translate(${280 - EMBLEM_W / 2} ${254 - EMBLEM_H}) scale(${EMBLEM_W / EMBLEM_VIEWBOX.width})`}>
                  {EMBLEM_PATHS.map((p) => (
                    <path key={p.name} d={p.d} fill={p.fill} />
                  ))}
                </g>
              </g>
            </g>
          </g>
        </g>

        {/* foam bubbles drifting up from the canopy */}
        {!reduced &&
          BUBBLES.map((b, i) => (
            <circle
              key={i}
              cx={b.x}
              cy={b.y}
              r={b.r}
              fill="#fff"
              fillOpacity="0.5"
              stroke="#5bc2e7"
              strokeOpacity="0.7"
              strokeWidth="1.5"
              className="animate-bubble"
              style={{ transformBox: "fill-box", "--bubble-dur": b.dur, "--bubble-delay": b.delay } as React.CSSProperties}
            />
          ))}
      </svg>

      {/* service labels on the fruit (decorative; hidden on small screens) */}
      <div className="pointer-events-none absolute inset-0 hidden sm:block" aria-hidden>
        {BRANCHES.map((b, i) => {
          const s = labelled[i]
          if (!s) return null
          const [x, y] = b.end
          const left = b.side === "l"
          // the top pair sit beside their fruit, keeping the logo fruit clear
          const outward = i >= BRANCHES.length - 2
          return (
            <span
              key={s.title}
              className="tree-label absolute whitespace-nowrap rounded-full border border-border bg-background/90 px-3 py-1 text-xs font-semibold text-foreground shadow-sm backdrop-blur"
              style={
                {
                  left: `${((x + (outward ? (left ? -18 : 18) : left ? 6 : -6)) / 560) * 100}%`,
                  top: `${((y + (outward ? 30 : 70)) / 600) * 100}%`,
                  "--tx": outward ? (left ? "-100%" : "0%") : "-50%",
                  "--d": `${2.3 + i * 0.1}s`,
                } as React.CSSProperties
              }
            >
              {s.title}
            </span>
          )
        })}
      </div>

      {!reduced && (
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-pressed={paused}
          aria-label={paused ? "Play tree animation" : "Pause tree animation"}
          className="absolute bottom-2 right-2 inline-flex size-9 items-center justify-center rounded-full border border-border bg-background/90 text-muted-foreground backdrop-blur hover:text-foreground"
        >
          {paused ? <Play className="size-4" /> : <Pause className="size-4" />}
        </button>
      )}
    </div>
  )
}
