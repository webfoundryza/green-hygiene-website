import { useEffect, useRef } from "react"
import { useReducedMotion } from "@/lib/motion"

/**
 * Writes the element's scroll progress (0 → 1) to a CSS custom property
 * (`--p`) on the element itself — no React re-renders. 0 when its top reaches
 * `start` × viewport height, 1 when its bottom does. Pinned to 1 with
 * reduced motion.
 */
export function useScrollProgress<T extends HTMLElement>(start = 0.75) {
  const ref = useRef<T>(null)
  const reduced = useReducedMotion()

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (reduced) {
      el.style.setProperty("--p", "1")
      return
    }
    let frame = 0
    const update = () => {
      frame = 0
      const r = el.getBoundingClientRect()
      const line = window.innerHeight * start
      const p = Math.min(1, Math.max(0, (line - r.top) / Math.max(1, r.height)))
      el.style.setProperty("--p", p.toFixed(4))
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll)
    return () => {
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [start, reduced])

  return ref
}
