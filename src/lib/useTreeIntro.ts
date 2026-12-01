import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react"
import { prefersReducedMotion } from "@/lib/motion"

const SEEN_KEY = "gh_tree_intro_seen"
/** When the fruit have landed and the sign has dropped, zoom out. */
const SETTLE_AT_MS = 3700
const SETTLE_MS = 1000

export type IntroPhase = "intro" | "settle" | "done"

function shouldPlay() {
  if (typeof window === "undefined") return false
  if (prefersReducedMotion()) return false
  const home = import.meta.env.BASE_URL // "/" or e.g. "/green-hygiene-website/"
  const path = window.location.pathname
  if ((path !== home && path + "/" !== home) || window.location.hash) return false
  if (window.scrollY > 10) return false
  try {
    if (sessionStorage.getItem(SEEN_KEY)) return false
  } catch {
    /* storage blocked: still play */
  }
  return true
}

/**
 * Landing intro: the hero tree starts dead centre of the screen, enlarged,
 * over a plain backdrop. Once the fruit appear it "zooms out" (a FLIP
 * transform back to identity) into its real slot in the hero.
 *
 * The tree never leaves its layout slot (no layout shift); only a transform
 * moves it. Plays once per session, never with reduced motion, and any key,
 * click on the backdrop, or the Skip button ends it early.
 */
export function useTreeIntro() {
  const [phase, setPhase] = useState<IntroPhase>(() => (shouldPlay() ? "intro" : "done"))
  const flipRef = useRef<HTMLDivElement>(null)
  const timers = useRef<number[]>([])

  // Before first paint: move/scale the tree to the centre of the viewport.
  useLayoutEffect(() => {
    const el = flipRef.current
    if (phase !== "intro" || !el) return
    const r = el.getBoundingClientRect()
    const vw = window.innerWidth
    const vh = window.innerHeight
    const s = Math.min((vh * 0.72) / r.height, (vw * 0.94) / r.width, 1.9)
    // centre on what you see (canopy top ~12% to ground ~97%), nudged up
    // so the intro phrase fits underneath
    const tx = vw / 2 - (r.left + r.width / 2)
    const ty = vh * 0.44 - (r.top + r.height * 0.54)
    el.style.transformOrigin = "50% 54%"
    el.style.transform = `translate(${tx}px, ${ty}px) scale(${s})`
  }, [phase])

  const settle = useCallback(() => {
    const el = flipRef.current
    timers.current.forEach(clearTimeout)
    timers.current = []
    if (el) {
      el.style.transition = `transform ${SETTLE_MS}ms cubic-bezier(0.65, 0, 0.35, 1)`
      el.style.transform = "none"
    }
    setPhase("settle")
    try {
      sessionStorage.setItem(SEEN_KEY, "1")
    } catch {
      /* ignore */
    }
    timers.current.push(
      window.setTimeout(() => {
        if (el) {
          el.style.transition = ""
          el.style.transform = ""
          el.style.transformOrigin = ""
        }
        setPhase("done")
      }, SETTLE_MS)
    )
  }, [])

  useEffect(() => {
    if (phase !== "intro") return
    const prev = document.documentElement.style.overflow
    document.documentElement.style.overflow = "hidden"
    timers.current.push(window.setTimeout(settle, SETTLE_AT_MS))
    // Any key ends the intro, so keyboard users never tab into hidden content.
    const onKey = () => settle()
    window.addEventListener("keydown", onKey)
    window.addEventListener("resize", settle)
    return () => {
      document.documentElement.style.overflow = prev
      window.removeEventListener("keydown", onKey)
      window.removeEventListener("resize", settle)
    }
  }, [phase, settle])

  useEffect(() => () => timers.current.forEach(clearTimeout), [])

  return { phase, flipRef, skip: settle }
}
