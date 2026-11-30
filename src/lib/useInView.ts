import { useEffect, useRef, useState } from "react"

/**
 * Flips to `true` (once) when the element scrolls into view.
 *
 * Uses IntersectionObserver. Where it is missing, the element is treated as
 * in view straight away, so content can never get stuck hidden ("fail open").
 *
 * `margin` is the fraction of the viewport height the element's top must pass
 * before it counts (0.9 = trigger when it is 10% above the bottom edge).
 */
export function useInView<T extends HTMLElement>(margin = 0.9) {
  const ref = useRef<T>(null)
  const [inView, setInView] = useState(
    () => typeof window !== "undefined" && !("IntersectionObserver" in window)
  )

  useEffect(() => {
    const el = ref.current
    if (!el || inView) return
    const bottom = Math.round((1 - margin) * 100)
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setInView(true)
          io.disconnect()
        }
      },
      { rootMargin: `0px 0px -${bottom}% 0px` }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [margin, inView])

  return { ref, inView }
}
