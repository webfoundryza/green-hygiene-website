import { useEffect, useRef } from "react"
import { useReducedMotion } from "@/lib/motion"

/**
 * Scroll-linked vertical parallax. Moves the element by `speed` × scrollY
 * (e.g. 0.15 → 15px per 100px scrolled), using transform only, throttled to
 * one update per animation frame. Off when reduced motion is requested.
 */
export function useParallax<T extends HTMLElement>(speed: number) {
  const ref = useRef<T>(null)
  const reduced = useReducedMotion()

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (reduced) {
      el.style.transform = ""
      return
    }
    let frame = 0
    const update = () => {
      frame = 0
      // stop once the hero is well out of view
      const y = Math.min(window.scrollY, window.innerHeight * 1.5)
      el.style.transform = `translate3d(0, ${(y * speed).toFixed(1)}px, 0)`
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => {
      window.removeEventListener("scroll", onScroll)
      if (frame) cancelAnimationFrame(frame)
      el.style.transform = ""
    }
  }, [speed, reduced])

  return ref
}
