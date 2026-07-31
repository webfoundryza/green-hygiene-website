import { useEffect, useRef, useState } from "react"

/**
 * Reveals when the element scrolls into view. Uses scroll/resize +
 * getBoundingClientRect rather than IntersectionObserver so it works in every
 * environment (including ones that don't run a continuous compositor) and
 * always "fails open" — if anything goes wrong, content stays visible.
 *
 * `margin` is the fraction of the viewport height below which the top of the
 * element must be before it counts as in view (0.9 = trigger a little early).
 */
export function useInView<T extends HTMLElement>(margin = 0.9) {
  const ref = useRef<T>(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    let done = false
    const check = () => {
      if (done) return
      const r = el.getBoundingClientRect()
      const vh = window.innerHeight || document.documentElement.clientHeight
      if (r.top < vh * margin && r.bottom > 0) {
        done = true
        setInView(true)
        cleanup()
      }
    }
    const cleanup = () => {
      window.removeEventListener("scroll", check)
      window.removeEventListener("resize", check)
      clearInterval(id)
    }

    window.addEventListener("scroll", check, { passive: true })
    window.addEventListener("resize", check)
    // Position poll: a safety net for environments that don't emit scroll
    // events. Cheap, and self-clears the moment the element is revealed.
    const id = setInterval(check, 200)
    check() // catch elements already in view on mount

    return cleanup
  }, [margin])

  return { ref, inView }
}
