import { useEffect, useRef, useState } from "react"
import { Pause, Play } from "lucide-react"
import { services } from "@/data/site"
import { EMBLEM_PATHS } from "@/data/emblem"
import { useReducedMotion } from "@/lib/motion"
import { useServiceSelection } from "@/lib/serviceSelection"
import { cn } from "@/lib/utils"

// ── Geometry helpers (viewBox 560 × 600) ────────────────────────────────────

type P = [number, number]
const r1 = (v: number) => Math.round(v * 10) / 10

function bezier(p0: P, p1: P, p2: P, p3: P, t: number): [P, P] {
  const u = 1 - t
  const pt: P = [
    u * u * u * p0[0] + 3 * u * u * t * p1[0] + 3 * u * t * t * p2[0] + t * t * t * p3[0],
    u * u * u * p0[1] + 3 * u * u * t * p1[1] + 3 * u * t * t * p2[1] + t * t * t * p3[1],
  ]
  const d: P = [
    3 * u * u * (p1[0] - p0[0]) + 6 * u * t * (p2[0] - p1[0]) + 3 * t * t * (p3[0] - p2[0]),
    3 * u * u * (p1[1] - p0[1]) + 6 * u * t * (p2[1] - p1[1]) + 3 * t * t * (p3[1] - p2[1]),
  ]
  return [pt, d]
}

/** A filled, tapering limb along a cubic curve: width w0 at the base → w1 at the tip. */
function limb(p0: P, p1: P, p2: P, p3: P, w0: number, w1: number, n = 22) {
  const left: P[] = []
  const right: P[] = []
  for (let i = 0; i <= n; i++) {
    const t = i / n
    const [pt, d] = bezier(p0, p1, p2, p3, t)
    const len = Math.hypot(d[0], d[1]) || 1
    const nx = -d[1] / len
    const ny = d[0] / len
    const w = (w0 + (w1 - w0) * Math.pow(t, 0.85)) / 2
    left.push([pt[0] + nx * w, pt[1] + ny * w])
    right.push([pt[0] - nx * w, pt[1] - ny * w])
  }
  const tip = bezier(p0, p1, p2, p3, 1)[0]
  const pts = [...left, [tip[0], tip[1]] as P, ...right.reverse()]
  return "M" + pts.map((p) => `${r1(p[0])} ${r1(p[1])}`).join("L") + "Z"
}

// ── The tree ────────────────────────────────────────────────────────────────

const BASE: P = [280, 572]

const TRUNK = limb(BASE, [288, 486], [268, 410], [277, 330], 46, 20)
const ROOT_FLARE = "M240 574 C 258 566, 266 548, 265 524 L 295 524 C 295 548, 304 566, 322 574 Z"
const BARK = ["M272 548 C 270 506, 276 470, 272 430", "M289 520 C 291 488, 286 452, 290 410", "M279 470 C 281 450, 278 432, 281 414"]

type Limb = { d: string; from: P; delay: number }
const mk = (p0: P, p1: P, p2: P, p3: P, w0: number, w1: number, delay: number): Limb => ({ d: limb(p0, p1, p2, p3, w0, w1), from: p0, delay })
const LIMBS: Limb[] = [
  // main limbs
  mk([276, 342], [240, 318], [204, 286], [166, 252], 21, 7, 0.7),
  mk([279, 346], [322, 320], [362, 288], [398, 248], 21, 7, 0.75),
  mk([277, 336], [271, 282], [291, 222], [284, 168], 18, 5, 0.8),
  // a low limb below the canopy
  mk([280, 430], [258, 418], [236, 404], [214, 382], 10, 3, 0.65),
  mk([279, 404], [300, 394], [322, 382], [340, 362], 9, 3, 0.7),
  // secondary limbs
  mk([206, 288], [186, 288], [164, 294], [138, 306], 8, 2.5, 1.0),
  mk([192, 270], [190, 246], [184, 222], [176, 196], 7, 2.5, 1.05),
  mk([360, 284], [384, 286], [408, 292], [432, 302], 8, 2.5, 1.05),
  mk([378, 266], [382, 242], [384, 218], [382, 190], 7, 2.5, 1.1),
  mk([281, 246], [266, 226], [250, 206], [234, 178], 6, 2, 1.1),
  mk([285, 222], [302, 204], [320, 186], [338, 160], 6, 2, 1.15),
]

const GRASS = [
  "M214 576 q 4 -14 2 -24 q 6 10 4 24 Z", "M232 576 q -2 -12 -8 -20 q 12 6 12 20 Z",
  "M330 576 q 2 -14 8 -22 q -2 12 -2 22 Z", "M350 576 q -4 -10 -2 -18 q 6 8 8 18 Z",
  "M300 578 q 1 -10 -2 -16 q 6 6 6 16 Z", "M252 578 q 3 -9 1 -15 q 5 7 4 15 Z",
]

// Foliage: clumps placed on a dome-shaped crown, each drawn as a dark
// underside, a mid body and (on the lit, top-left side) a highlight.
type Clump = { x: number; y: number; r: number; tone: number; delay: number }
const CROWN = { cx: 282, cy: 240, rx: 190, ry: 132 }
const CLUMPS: Clump[] = (() => {
  const out: Clump[] = []
  const N = 52
  const golden = Math.PI * (3 - Math.sqrt(5))
  for (let i = 0; i < N; i++) {
    const rad = Math.sqrt((i + 0.5) / N)
    const a = i * golden
    const sx = Math.cos(a) * rad
    const sy = Math.sin(a) * rad
    const x = CROWN.cx + sx * CROWN.rx
    const y = CROWN.cy + sy * CROWN.ry * (sy > 0 ? 0.72 : 1) // flatter underside
    const r = 30 + ((i * 37) % 15) // 30–44, deterministic variety
    out.push({ x, y, r, tone: i % 3, delay: 1.0 + rad * 0.9 + (i % 4) * 0.03 })
  }
  return out
})()
const MID = ["#3a8c2c", "#43a035", "#4faf3e"]

// small leaves around the crown's edge for a natural silhouette
const LEAF = "M0 0 C 9 -6, 12 -19, 0 -30 C -12 -19, -9 -6, 0 0 Z"
const EDGE_LEAVES = Array.from({ length: 34 }, (_, i) => {
  const a = (i / 34) * Math.PI * 2 + 0.12
  const sy = Math.sin(a)
  const x = CROWN.cx + Math.cos(a) * (CROWN.rx + 22)
  const y = CROWN.cy + sy * (CROWN.ry + 18) * (sy > 0 ? 0.76 : 1)
  const deg = (a * 180) / Math.PI + 90
  return { x, y, deg, c: i % 3 === 0 ? "#8dc63f" : i % 3 === 1 ? "#4faf3e" : "#3a8c2c", s: 0.8 + (i % 3) * 0.15, delay: 1.7 + (i % 6) * 0.05 }
})

// leaf tufts on the two low limbs below the crown
const TUFTS = [
  ...[-70, -30, 10, 50].map((deg, i) => ({ x: 214, y: 382, deg: deg - 40, c: ["#4faf3e", "#8dc63f", "#3a8c2c", "#4faf3e"][i], s: 0.9, delay: 1.4 + i * 0.06 })),
  ...[-50, -10, 30, 70].map((deg, i) => ({ x: 340, y: 362, deg: deg + 30, c: ["#3a8c2c", "#4faf3e", "#8dc63f", "#4faf3e"][i], s: 0.9, delay: 1.5 + i * 0.06 })),
]

// ── Logo fruit ──────────────────────────────────────────────────────────────
// The Green Hygiene emblem, each fruit in a single brand colour.
const FRUIT_COLOURS = ["#b81c59", "#3fa9d6", "#4cb042"] // cherry, blue, green
const FRUIT_W = 50
const FRUIT_SCALE = FRUIT_W / 68
const FRUIT_H = 80 * FRUIT_SCALE
const STEM_X = 32.5 // where the emblem's two leaves meet, in emblem units

const FRUITS: { x: number; y: number }[] = [
  { x: 146, y: 262 },
  { x: 418, y: 252 },
  { x: 218, y: 182 },
  { x: 350, y: 168 },
  { x: 282, y: 238 },
  { x: 214, y: 300 },
]

export function HeroTree({ className, children }: { className?: string; children?: React.ReactNode }) {
  const reduced = useReducedMotion()
  const [paused, setPaused] = useState(false)
  const [hover, setHover] = useState<number | null>(null)
  const { has, toggle } = useServiceSelection()
  const [pickKey, setPickKey] = useState<Record<number, number>>({})
  const [hintGone, setHintGone] = useState(false)
  const [hintReady, setHintReady] = useState(false)
  const showHint = hintReady && !hintGone

  // Show the "tap a fruit" nudge once, after the sign has landed, for a few seconds.
  useEffect(() => {
    let seen = false
    try {
      seen = !!localStorage.getItem("gh_fruit_hint_seen")
    } catch {
      /* ignore */
    }
    if (seen) return
    const on = window.setTimeout(() => setHintReady(true), reduced ? 600 : 5600)
    const off = window.setTimeout(() => setHintGone(true), reduced ? 7000 : 11600)
    return () => {
      clearTimeout(on)
      clearTimeout(off)
    }
  }, [reduced])

  function pick(i: number) {
    const title = services[i]?.title
    if (!title) return
    const adding = !has(title)
    toggle(title)
    if (adding && !reduced) setPickKey((k) => ({ ...k, [i]: Date.now() }))
    setHintGone(true)
    try {
      localStorage.setItem("gh_fruit_hint_seen", "1")
    } catch {
      /* ignore */
    }
  }
  const wrapRef = useRef<HTMLDivElement>(null)
  const tiltRef = useRef<SVGGElement>(null)

  // Crown leans gently toward the pointer (fine pointers only).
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
      target = ((e.clientX - r.left) / r.width - 0.5) * 4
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

  const labelled = services.slice(0, FRUITS.length)
  const css = (v: Record<string, string>) => v as React.CSSProperties

  return (
    <div ref={wrapRef} className={cn("relative select-none [container-type:inline-size]", className)}>
      <svg
        viewBox="0 0 560 600"
        className={cn("block h-auto w-full overflow-visible", paused && "motion-paused")}
        aria-hidden
        focusable="false"
      >
        <defs>
          <linearGradient id="gh-bark" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#4a3220" />
            <stop offset="0.45" stopColor="#7a5638" />
            <stop offset="1" stopColor="#553a25" />
          </linearGradient>
          <radialGradient id="gh-sky" cx="50%" cy="42%" r="55%">
            <stop offset="0" stopColor="#8dc63f" stopOpacity="0.22" />
            <stop offset="0.6" stopColor="#5bc2e7" stopOpacity="0.08" />
            <stop offset="1" stopColor="#5bc2e7" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="gh-ground" cx="50%" cy="50%" r="50%">
            <stop offset="0" stopColor="#6cbf45" stopOpacity="0.55" />
            <stop offset="1" stopColor="#6cbf45" stopOpacity="0" />
          </radialGradient>
        </defs>

        <circle cx="280" cy="270" r="270" fill="url(#gh-sky)" />

        {/* ground */}
        <g className="grow-from" style={css({ transformOrigin: "280px 574px", "--d": "0s", "--dur": "0.6s" })}>
          <ellipse cx="282" cy="578" rx="150" ry="16" fill="url(#gh-ground)" />
          <ellipse cx="282" cy="576" rx="70" ry="6" fill="#0f2a17" opacity="0.18" />
          {GRASS.map((d) => (
            <path key={d} d={d} fill="#4faf3e" />
          ))}
        </g>

        <g className="canopy-sway">
          <g ref={tiltRef} style={{ transformBox: "view-box", transformOrigin: "280px 572px" }}>
            {/* trunk */}
            <g className="trunk-grow">
              <path d={ROOT_FLARE} fill="url(#gh-bark)" />
              <path d={TRUNK} fill="url(#gh-bark)" />
              <g fill="none" stroke="#3a2617" strokeOpacity="0.4" strokeWidth="2" strokeLinecap="round">
                {BARK.map((d) => (
                  <path key={d} d={d} />
                ))}
              </g>
            </g>

            {/* foliage, back layer (dark underside) */}
            {CLUMPS.map((c, i) => (
              <circle
                key={`b${i}`}
                cx={c.x + 5}
                cy={c.y + 10}
                r={c.r}
                fill="#24601b"
                className="blob-pop"
                style={css({ "--d": `${c.delay}s` })}
              />
            ))}

            {/* limbs (disappear into the foliage) */}
            {LIMBS.map((l, i) => (
              <path
                key={i}
                d={l.d}
                fill="url(#gh-bark)"
                className="grow-from"
                style={css({ transformOrigin: `${l.from[0]}px ${l.from[1]}px`, "--d": `${l.delay}s`, "--dur": "0.7s" })}
              />
            ))}

            {/* foliage, body + highlights (leaves gaps so limbs show through) */}
            {CLUMPS.map((c, i) => (
              <g key={`m${i}`} className="blob-pop" style={css({ "--d": `${c.delay + 0.05}s` })}>
                <circle cx={c.x} cy={c.y} r={c.r * 0.92} fill={MID[c.tone]} />
                {(c.x < CROWN.cx + 40 || c.y < CROWN.cy - 30) && (
                  <circle cx={c.x - c.r * 0.22} cy={c.y - c.r * 0.26} r={c.r * 0.58} fill="#5fb840" fillOpacity="0.55" />
                )}
              </g>
            ))}

            {/* edge leaves */}
            {EDGE_LEAVES.map((l, i) => (
              <g key={`e${i}`} transform={`translate(${r1(l.x)} ${r1(l.y)}) rotate(${r1(l.deg)}) scale(${l.s})`}>
                <path d={LEAF} fill={l.c} className="leaf-pop" style={css({ "--d": `${l.delay}s` })} />
              </g>
            ))}

            {TUFTS.map((l, i) => (
              <g key={`t${i}`} transform={`translate(${l.x} ${l.y}) rotate(${l.deg}) scale(${l.s})`}>
                <path d={LEAF} fill={l.c} className="leaf-pop" style={css({ "--d": `${l.delay}s` })} />
              </g>
            ))}

            {/* ropes the sign hangs from (attached to the two low limbs) */}
            {children && (
              <g fill="none" stroke="#7a5638" strokeWidth="2.5" strokeLinecap="round">
                <path d="M214 384 L 162 416" pathLength={1} className="tree-draw" style={css({ "--d": "2.35s", "--dur": "0.35s" })} />
                <path d="M340 364 L 398 416" pathLength={1} className="tree-draw" style={css({ "--d": "2.35s", "--dur": "0.35s" })} />
              </g>
            )}

            {/* logo fruit — each one is a service you can pick */}
            {FRUITS.map((f, i) => {
              const title = labelled[i]?.title
              const picked = !!title && has(title)
              const lift = hover === i
              return (
                <g key={`f${i}`} transform={`translate(${f.x - STEM_X * FRUIT_SCALE} ${f.y})`}>
                  <g className="fruit-drop" style={css({ "--d": `${2.0 + i * 0.12}s` })}>
                    <g className="fruit-swing" style={css({ "--sd": `${-(i * 0.7)}s` })}>
                      {/* re-keyed on each pick so the drop-and-regrow plays again */}
                      <g key={pickKey[i] ?? 0} className={pickKey[i] ? "fruit-pick" : undefined}>
                        <g
                          style={{
                            transformBox: "fill-box",
                            transformOrigin: "50% 0%",
                            transform: lift ? "scale(1.18)" : "scale(1)",
                            transition: "transform 0.25s cubic-bezier(0.34, 1.56, 0.64, 1)",
                          }}
                        >
                          <path d={`M${STEM_X * FRUIT_SCALE} -8 L${STEM_X * FRUIT_SCALE} 3`} stroke="#4a3220" strokeWidth="2.4" strokeLinecap="round" />
                          <g transform={`scale(${FRUIT_SCALE})`}>
                            <g transform="translate(2.5 4)" opacity="0.28">
                              {EMBLEM_PATHS.map((p) => (
                                <path key={`s${p.name}`} d={p.d} fill="#0f2a17" stroke="#0f2a17" strokeWidth={7} strokeLinejoin="round" />
                              ))}
                            </g>
                            {EMBLEM_PATHS.map((p) => (
                              <path key={`o${p.name}`} d={p.d} fill="#fff" stroke="#fff" strokeWidth={7} strokeLinejoin="round" />
                            ))}
                            {EMBLEM_PATHS.map((p) => (
                              <path key={p.name} d={p.d} fill={FRUIT_COLOURS[i % FRUIT_COLOURS.length]} />
                            ))}
                          </g>
                          {/* picked: a tick badge */}
                          {picked && (
                            // position on the outer <g>: the pop animation's CSS transform
                            // would otherwise replace the SVG transform attribute
                            <g transform={`translate(${FRUIT_W - 2} ${FRUIT_H * 0.32})`}>
                              <g className="leaf-pop" style={css({ "--d": "0.55s" })}>
                                <circle r="10" fill="#2f7a23" stroke="#fff" strokeWidth="2.5" />
                                <path d="M-4.5 0.5 L-1.2 3.8 L4.8 -3" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
                              </g>
                            </g>
                          )}
                        </g>
                      </g>
                    </g>
                  </g>
                </g>
              )
            })}
          </g>
        </g>
      </svg>

      {/* real buttons over each fruit: tap / click / keyboard to pick a service */}
      <div className="absolute inset-0" style={{ pointerEvents: "none" }}>
        {FRUITS.map((f, i) => {
          const s = labelled[i]
          if (!s) return null
          const picked = has(s.title)
          const cx = f.x - STEM_X * FRUIT_SCALE + FRUIT_W / 2
          const cy = f.y + FRUIT_H / 2
          return (
            <button
              key={s.title}
              type="button"
              aria-pressed={picked}
              aria-label={picked ? `${s.title}: added to your request. Press to remove.` : `Pick ${s.title}: add it to your request`}
              onClick={() => pick(i)}
              onPointerEnter={() => setHover(i)}
              onPointerLeave={() => setHover((h) => (h === i ? null : h))}
              onFocus={() => setHover(i)}
              onBlur={() => setHover((h) => (h === i ? null : h))}
              className="fruit-hit absolute size-[max(44px,11cqw)] -translate-x-1/2 -translate-y-1/2 cursor-pointer rounded-full focus-visible:outline-offset-0"
              style={{ left: `${(cx / 560) * 100}%`, top: `${(cy / 600) * 100}%`, pointerEvents: "auto" }}
            />
          )
        })}
      </div>

      {/* service name for the hovered / focused fruit */}
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        {FRUITS.map((f, i) => {
          const s = labelled[i]
          if (!s) return null
          const picked = has(s.title)
          return (
            <span
              key={s.title}
              className={cn(
                "absolute whitespace-nowrap rounded-full bg-forest px-3 py-1 text-xs font-semibold text-white shadow-lg transition-[opacity,transform] duration-200",
                hover === i ? "opacity-100" : "opacity-0"
              )}
              style={{
                left: `${(f.x / 560) * 100}%`,
                top: `${((f.y + FRUIT_H * 1.18 + 8) / 600) * 100}%`,
                transform: `translate(-50%, ${hover === i ? "0" : "-4px"})`,
              }}
            >
              {picked ? `✓ ${s.title}` : `+ ${s.title}`}
            </span>
          )
        })}
      </div>

      {/* one-time nudge toward the interaction */}
      {showHint && (
        <div
          className="hint-pop pointer-events-none absolute z-10 whitespace-nowrap rounded-full bg-brand-green-ink px-3.5 py-1.5 text-xs font-semibold text-white shadow-lg"
          style={{ left: `${((FRUITS[0].x + 4) / 560) * 100}%`, top: `${((FRUITS[0].y - 34) / 600) * 100}%`, transform: "translateX(-50%)" }}
          aria-hidden
        >
          Tap a fruit to add a service
          <span className="absolute left-1/2 top-full size-2.5 -translate-x-1/2 -translate-y-1/2 rotate-45 bg-brand-green-ink" />
        </div>
      )}

      {children}

      {!reduced && (
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-pressed={paused}
          aria-label={paused ? "Play tree animation" : "Pause tree animation"}
          className="absolute right-2 top-2 inline-flex size-9 items-center justify-center rounded-full border border-border bg-background/90 text-muted-foreground backdrop-blur hover:text-foreground"
        >
          {paused ? <Play className="size-4" /> : <Pause className="size-4" />}
        </button>
      )}
    </div>
  )
}
