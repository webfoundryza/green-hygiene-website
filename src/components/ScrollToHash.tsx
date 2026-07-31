import { useEffect } from "react"
import { useLocation } from "react-router-dom"

/**
 * Keeps scroll position sensible across client-side navigation:
 * - if the URL has a hash, scroll that section into view
 * - otherwise jump to the top on route change
 */
export function ScrollToHash() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      // wait a frame so the target route has rendered
      requestAnimationFrame(() => {
        const el = document.querySelector(hash)
        if (el) el.scrollIntoView({ behavior: "smooth" })
      })
      return
    }
    window.scrollTo({ top: 0 })
  }, [pathname, hash])

  return null
}
