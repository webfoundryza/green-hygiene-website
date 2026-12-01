import { useEffect, useLayoutEffect, useRef, useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { ArrowRight } from "lucide-react"
import { treeLinks } from "@/data/site"
import { EMBLEM_PATHS } from "@/data/emblem"
import { FRUIT_COLOURS } from "@/data/fruit"
import { useReducedMotion } from "@/lib/motion"
import { cn } from "@/lib/utils"
import { asset } from "@/lib/asset"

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
const ROOT_FLARE =
  "M226 576 C 246 572, 258 562, 263 546 C 266 534, 266 526, 266 520 L 294 520 C 294 530, 296 540, 302 550 C 310 564, 326 572, 340 576 C 318 578, 300 574, 292 570 C 286 576, 274 576, 268 570 C 258 576, 240 578, 226 576 Z"
// dark bark furrows and a few sunlit ridges
const BARK_DARK = [
  "M268 556 C 266 520, 274 484, 269 446 S 272 380, 270 350",
  "M284 560 C 288 522, 280 486, 286 448 S 280 384, 283 352",
  "M276 520 C 278 500, 274 482, 277 462",
  "M291 498 C 293 476, 289 456, 292 432",
  "M263 470 C 262 452, 266 436, 264 418",
]
const BARK_LIGHT = ["M262 540 C 260 512, 266 480, 262 452", "M273 430 C 271 404, 276 382, 273 360"]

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

// ── Foliage ────────────────────────────────────────────────────────────────
// A natural, three-lobed crown built from irregular leaf masses. Each mass
// has a dark underside, a body shaded by a sun from the top-left, and a
// sprinkle of individual leaves for texture. Everything is generated from a
// seeded random so the tree looks the same on every visit.

function seeded(seed: number) {
  let s = seed
  return () => {
    s = (s * 16807) % 2147483647
    return (s - 1) / 2147483646
  }
}
const rand = seeded(11)

/** An irregular, organic blob outline (closed Catmull-Rom through wobbly points). */
function blob(cx: number, cy: number, r: number, wobble = 0.09, n = 16) {
  const pts: P[] = Array.from({ length: n }, (_, i) => {
    const a = (i / n) * Math.PI * 2 + rand() * 0.08
    const k = 1 + (rand() - 0.5) * 2 * wobble
    return [cx + Math.cos(a) * r * k, cy + Math.sin(a) * r * k * 0.9]
  })
  let d = `M${r1(pts[0][0])} ${r1(pts[0][1])}`
  for (let i = 0; i < n; i++) {
    const p0 = pts[(i - 1 + n) % n], p1 = pts[i], p2 = pts[(i + 1) % n], p3 = pts[(i + 2) % n]
    const c1: P = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6]
    const c2: P = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6]
    d += `C${r1(c1[0])} ${r1(c1[1])} ${r1(c2[0])} ${r1(c2[1])} ${r1(p2[0])} ${r1(p2[1])}`
  }
  return d + "Z"
}

const CROWN = { cx: 282, cy: 238 }
// lobes of the crown: [cx, cy, rx, ry, count]
const LOBES: [number, number, number, number, number][] = [
  [186, 262, 92, 78, 11],
  [284, 186, 104, 84, 13],
  [382, 256, 92, 78, 11],
  [284, 290, 120, 58, 9],
]
// natural greens, dark → sunlit
const GREENS = ["#24561b", "#2f6f22", "#3f8a2c", "#56a83a", "#74bb45", "#9ccf5f"]
const LEAF = "M0 0 C 9 -6, 12 -19, 0 -30 C -12 -19, -9 -6, 0 0 Z"

type Clump = {
  x: number
  y: number
  r: number
  back: string
  body: string
  leaves: { x: number; y: number; rot: number; s: number; c: string }[]
  delay: number
}

const CLUMPS: Clump[] = (() => {
  const out: Clump[] = []
  const golden = Math.PI * (3 - Math.sqrt(5))
  for (const [lx, ly, rx, ry, count] of LOBES) {
    for (let i = 0; i < count; i++) {
      const rad = Math.sqrt((i + 0.5) / count)
      const a = i * golden + rand()
      const x = lx + Math.cos(a) * rad * rx
      const y = ly + Math.sin(a) * rad * ry
      const r = 26 + rand() * 16
      // how much sun this mass gets: up-and-left of the crown centre = brighter
      const lit = Math.max(0, Math.min(1, 0.55 - ((x - CROWN.cx) / 380) * 0.6 - ((y - CROWN.cy) / 240) * 0.9))
      const leaves = Array.from({ length: 9 }, () => {
        const la = rand() * Math.PI * 2
        const lr = Math.sqrt(rand()) * r * 0.85
        const lx2 = x + Math.cos(la) * lr
        const ly2 = y + Math.sin(la) * lr * 0.9
        // leaves on the upper-left of each mass catch more light
        const local = (x - lx2) / r * 0.25 + (y - ly2) / r * 0.35
        const tone = Math.round(Math.max(1, Math.min(5, 1 + (lit + local) * 4.2 + (rand() - 0.5))))
        return { x: lx2, y: ly2, rot: rand() * 360, s: 0.36 + rand() * 0.16, c: GREENS[tone] }
      })
      out.push({
        x,
        y,
        r,
        back: blob(x + 5, y + 9, r * 1.02),
        body: blob(x, y, r * 0.96),
        leaves,
        delay: 1.0 + Math.hypot(x - CROWN.cx, y - CROWN.cy) / 260 + rand() * 0.12,
      })
    }
  }
  // draw higher masses first so lower (nearer) ones overlap them
  return out.sort((a, b) => a.y - b.y)
})()

// loose leaves around the crown's edge for a natural, leafy silhouette
const EDGE_LEAVES = Array.from({ length: 46 }, (_, i) => {
  const lobe = LOBES[i % 3]
  const a = rand() * Math.PI * 2
  const x = lobe[0] + Math.cos(a) * (lobe[2] + 14 + rand() * 10)
  const y = lobe[1] + Math.sin(a) * (lobe[3] + 10 + rand() * 8)
  const deg = (Math.atan2(y - CROWN.cy, x - CROWN.cx) * 180) / Math.PI + 90 + (rand() - 0.5) * 50
  const up = y < CROWN.cy
  return { x, y, deg, c: GREENS[up ? 3 + Math.floor(rand() * 3) : 1 + Math.floor(rand() * 2)], s: 0.42 + rand() * 0.22, delay: 1.7 + rand() * 0.35 }
})

// leaf tufts on the two low limbs below the crown
const TUFTS = [
  ...[-70, -30, 10, 50].map((deg, i) => ({ x: 214, y: 382, deg: deg - 40, c: GREENS[[3, 4, 2, 3][i]], s: 0.7, delay: 1.4 + i * 0.06 })),
  ...[-50, -10, 30, 70].map((deg, i) => ({ x: 340, y: 362, deg: deg + 30, c: GREENS[[2, 3, 4, 3][i]], s: 0.7, delay: 1.5 + i * 0.06 })),
]

// ── Logo fruit ──────────────────────────────────────────────────────────────
// The Green Hygiene emblem, each fruit in a single brand colour.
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

/** "/refills#planner" → { pathname: "/refills", hash: "#planner" } */
function toLocation(to: string) {
  const [pathname, hash] = to.split("#")
  return hash ? { pathname: pathname || "/", hash: `#${hash}` } : to
}

type TreeLink = (typeof treeLinks)[number]

/** Floating page preview anchored to a fruit, kept inside the tree's box. */
function FruitPreview({
  link,
  fruit,
  colour,
  boxRef,
  onEnter,
  onLeave,
  onGo,
}: {
  link: TreeLink
  fruit: { x: number; y: number }
  colour: string
  boxRef: React.RefObject<HTMLDivElement | null>
  onEnter: () => void
  onLeave: () => void
  onGo: () => void
}) {
  const cardRef = useRef<HTMLAnchorElement>(null)
  const [pos, setPos] = useState<{ left: number; top: number; below: boolean } | null>(null)

  useLayoutEffect(() => {
    const box = boxRef.current
    const card = cardRef.current
    if (!box || !card) return
    const bw = box.clientWidth
    const bh = box.clientHeight
    const cw = card.offsetWidth
    const ch = card.offsetHeight
    const cx = ((fruit.x - STEM_X * FRUIT_SCALE + FRUIT_W / 2) / 560) * bw
    const fy = (fruit.y / 600) * bh
    const fh = (FRUIT_H / 600) * bh
    // prefer opening upward (it may overlap the headline while open); only
    // drop below the fruit when there truly isn't room above
    const roomAbove = fy + box.getBoundingClientRect().top - 88 // keep clear of the sticky header
    const below = roomAbove < ch + 14
    const left = Math.min(Math.max(cx - cw / 2, 4), bw - cw - 4)
    const top = below ? fy + fh + 14 : fy - ch - 14
    setPos({ left, top, below })
  }, [boxRef, fruit])

  return (
    <Link
      ref={cardRef}
      to={toLocation(link.to)}
      onClick={(e) => {
        e.preventDefault()
        onGo()
      }}
      onPointerEnter={onEnter}
      onPointerLeave={onLeave}
      tabIndex={-1}
      aria-hidden
      className="preview-pop absolute z-20 block w-[min(280px,72%)] overflow-hidden rounded-2xl bg-white text-left shadow-2xl shadow-black/20 ring-1 ring-border"
      style={{ left: pos?.left ?? 0, top: pos?.top ?? 0, visibility: pos ? "visible" : "hidden", transformOrigin: pos?.below ? "50% 0%" : "50% 100%" }}
    >
      {/* mini browser bar */}
      <div className="flex items-center gap-1.5 border-b border-border bg-muted/70 px-3 py-1.5">
        <span className="size-2 rounded-full bg-[#c02060]/70" />
        <span className="size-2 rounded-full bg-[#5bc2e7]/80" />
        <span className="size-2 rounded-full bg-[#4faf3e]/80" />
        <span className="ml-2 truncate rounded bg-white px-2 py-0.5 text-[10px] text-muted-foreground">greenhygiene.co.za{link.to === "/" ? "" : link.to}</span>
      </div>
      <img src={asset(link.image)} alt="" width={560} height={350} className="aspect-[16/10] w-full bg-muted object-cover object-top" />
      <div className="flex items-start gap-3 p-3">
        <span className="mt-1 size-3 shrink-0 rounded-full" style={{ background: colour }} />
        <div className="min-w-0 flex-1">
          <p className="font-semibold leading-tight text-foreground">{link.label}</p>
          <p className="mt-0.5 text-xs leading-snug text-muted-foreground">{link.description}</p>
          <p className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-brand-green-ink">
            Open page <ArrowRight className="size-3" />
          </p>
        </div>
      </div>
    </Link>
  )
}

export function HeroTree({ className }: { className?: string }) {
  const reduced = useReducedMotion()
  const navigate = useNavigate()
  // which fruit's page preview is open (hover, focus, or first tap on touch)
  const [active, setActive] = useState<number | null>(null)
  const [pickKey, setPickKey] = useState<Record<number, number>>({})
  const [hintGone, setHintGone] = useState(false)
  const [hintReady, setHintReady] = useState(false)
  const [canHover] = useState(() => typeof window !== "undefined" && window.matchMedia("(hover: hover)").matches)
  const lastPointer = useRef<string>("mouse")
  // was this fruit's preview already open when the finger went down? (a tap
  // also focuses the link, which opens the preview before the click fires)
  const openAtDown = useRef(false)
  const closeTimer = useRef<number | undefined>(undefined)
  const showHint = hintReady && !hintGone && active === null

  // Show the "explore" nudge once, after the fruit have landed, for a few seconds.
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

  const markHintSeen = () => {
    setHintGone(true)
    try {
      localStorage.setItem("gh_fruit_hint_seen", "1")
    } catch {
      /* ignore */
    }
  }

  const open = (i: number) => {
    window.clearTimeout(closeTimer.current)
    setActive(i)
    markHintSeen()
  }
  // small delay so the pointer can travel from the fruit onto the preview card
  const closeSoon = (i: number) => {
    window.clearTimeout(closeTimer.current)
    closeTimer.current = window.setTimeout(() => setActive((a) => (a === i ? null : a)), 180)
  }
  useEffect(() => () => window.clearTimeout(closeTimer.current), [])

  // Pluck the fruit (quick drop), then go to its page.
  const go = (i: number) => {
    const link = treeLinks[i]
    if (!link) return
    if (reduced) {
      navigate(toLocation(link.to))
      return
    }
    setPickKey((k) => ({ ...k, [i]: Date.now() }))
    window.setTimeout(() => navigate(toLocation(link.to)), 380)
  }

  const onFruitClick = (e: React.MouseEvent, i: number) => {
    e.preventDefault()
    // touch: first tap shows the preview, second tap (or the card) navigates
    if (lastPointer.current === "touch" && !openAtDown.current) {
      open(i)
      return
    }
    go(i)
  }

  const wrapRef = useRef<HTMLDivElement>(null)
  const tiltRef = useRef<SVGGElement>(null)

  // Warm the preview images as soon as the pointer comes near the tree.
  useEffect(() => {
    const wrap = wrapRef.current
    if (!wrap) return
    const warm = () => {
      treeLinks.forEach((l) => {
        const img = new Image()
        img.src = asset(l.image)
      })
      wrap.removeEventListener("pointerenter", warm)
      wrap.removeEventListener("focusin", warm)
    }
    wrap.addEventListener("pointerenter", warm)
    wrap.addEventListener("focusin", warm)
    return () => {
      wrap.removeEventListener("pointerenter", warm)
      wrap.removeEventListener("focusin", warm)
    }
  }, [])

  // Crown leans gently toward the pointer (fine pointers only).
  useEffect(() => {
    const wrap = wrapRef.current
    const g = tiltRef.current
    if (!wrap || !g || reduced || !window.matchMedia("(pointer: fine)").matches) return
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
  }, [reduced])

  const links = treeLinks.slice(0, FRUITS.length)
  const css = (v: Record<string, string>) => v as React.CSSProperties

  return (
    <div ref={wrapRef} className={cn("relative select-none [container-type:inline-size]", className)}>
      <svg
        viewBox="0 0 560 600"
        className="block h-auto w-full overflow-visible"
        aria-hidden
        focusable="false"
      >
        <defs>
          <linearGradient id="gh-bark" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#8a6141" />
            <stop offset="0.35" stopColor="#6f4b2f" />
            <stop offset="0.75" stopColor="#4d331f" />
            <stop offset="1" stopColor="#3a2616" />
          </linearGradient>
          {/* a leaf mass lit from the top-left */}
          <radialGradient id="gh-leaf" cx="34%" cy="30%" r="75%">
            <stop offset="0" stopColor="#7cc04a" />
            <stop offset="0.45" stopColor="#4f9e36" />
            <stop offset="1" stopColor="#2c6a20" />
          </radialGradient>
          <radialGradient id="gh-shadow" cx="50%" cy="50%" r="50%">
            <stop offset="0" stopColor="#0f2a17" stopOpacity="0.35" />
            <stop offset="1" stopColor="#0f2a17" stopOpacity="0" />
          </radialGradient>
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
          <ellipse cx="282" cy="579" rx="160" ry="17" fill="url(#gh-ground)" />
          {/* the crown's shadow, cast a little to the right (sun top-left) */}
          <ellipse cx="300" cy="577" rx="120" ry="10" fill="url(#gh-shadow)" />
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
              <g fill="none" strokeLinecap="round">
                {BARK_DARK.map((d) => (
                  <path key={d} d={d} stroke="#2e1e11" strokeOpacity="0.45" strokeWidth="1.8" />
                ))}
                {BARK_LIGHT.map((d) => (
                  <path key={d} d={d} stroke="#a57a54" strokeOpacity="0.5" strokeWidth="1.4" />
                ))}
              </g>
            </g>

            {/* foliage, back layer (dark underside) */}
            {CLUMPS.map((c, i) => (
              <path key={`b${i}`} d={c.back} fill="#1d4716" className="blob-pop" style={css({ "--d": `${c.delay}s` })} />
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

            {/* foliage: shaded leaf masses with individual leaves (gaps let limbs show through) */}
            {CLUMPS.map((c, i) => (
              <g key={`m${i}`} className="blob-pop" style={css({ "--d": `${c.delay + 0.05}s` })}>
                <path d={c.body} fill="url(#gh-leaf)" />
                {c.leaves.map((l, k) => (
                  <path
                    key={k}
                    d={LEAF}
                    fill={l.c}
                    transform={`translate(${r1(l.x)} ${r1(l.y)}) rotate(${r1(l.rot)}) scale(${r1(l.s * 100) / 100})`}
                  />
                ))}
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

            {/* logo fruit — each one leads to a page of the site */}
            {FRUITS.map((f, i) => {
              const lift = active === i
              return (
                <g key={`f${i}`} transform={`translate(${f.x - STEM_X * FRUIT_SCALE} ${f.y})`}>
                  <g className="fruit-drop" style={css({ "--d": `${2.0 + i * 0.12}s` })}>
                    <g className="fruit-swing" style={css({ "--sd": `${-(i * 0.7)}s` })}>
                      {/* re-keyed on each pluck so the drop animation plays again */}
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

      {/* real links over each fruit: hover / focus previews the page, click goes there */}
      <div className="absolute inset-0" style={{ pointerEvents: "none" }}>
        {FRUITS.map((f, i) => {
          const link = links[i]
          if (!link) return null
          const cx = f.x - STEM_X * FRUIT_SCALE + FRUIT_W / 2
          const cy = f.y + FRUIT_H / 2
          return (
            <Link
              key={link.label}
              to={toLocation(link.to)}
              aria-label={`${link.label}: ${link.description}`}
              onPointerDown={(e) => {
                lastPointer.current = e.pointerType
                openAtDown.current = active === i
              }}
              onClick={(e) => onFruitClick(e, i)}
              onPointerEnter={(e) => e.pointerType !== "touch" && open(i)}
              onPointerLeave={(e) => e.pointerType !== "touch" && closeSoon(i)}
              onFocus={() => open(i)}
              onBlur={() => closeSoon(i)}
              className="absolute size-[max(44px,11cqw)] -translate-x-1/2 -translate-y-1/2 rounded-full focus-visible:outline-offset-0"
              style={{ left: `${(cx / 560) * 100}%`, top: `${(cy / 600) * 100}%`, pointerEvents: "auto" }}
            />
          )
        })}
      </div>

      {/* page preview for the active fruit */}
      {active !== null && links[active] && (
        <FruitPreview
          key={active}
          link={links[active]}
          fruit={FRUITS[active]}
          colour={FRUIT_COLOURS[active % FRUIT_COLOURS.length]}
          boxRef={wrapRef}
          onEnter={() => open(active)}
          onLeave={() => closeSoon(active)}
          onGo={() => go(active)}
        />
      )}

      {/* one-time nudge toward the interaction */}
      {showHint && (
        <div
          className="hint-pop pointer-events-none absolute z-10 whitespace-nowrap rounded-full bg-brand-green-ink px-3.5 py-1.5 text-xs font-semibold text-white shadow-lg"
          style={{ left: `${((FRUITS[0].x + 4) / 560) * 100}%`, top: `${((FRUITS[0].y - 34) / 600) * 100}%`, transform: "translateX(-50%)" }}
          aria-hidden
        >
          {canHover ? "Hover a fruit to preview a page" : "Tap a fruit to explore"}
          <span className="absolute left-1/2 top-full size-2.5 -translate-x-1/2 -translate-y-1/2 rotate-45 bg-brand-green-ink" />
        </div>
      )}

    </div>
  )
}
