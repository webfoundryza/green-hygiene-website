import { useSyncExternalStore } from "react"

const QUERY = "(prefers-reduced-motion: reduce)"

function subscribe(onChange: () => void) {
  if (typeof window === "undefined" || !window.matchMedia) return () => {}
  const mql = window.matchMedia(QUERY)
  mql.addEventListener("change", onChange)
  return () => mql.removeEventListener("change", onChange)
}

function getSnapshot() {
  return typeof window !== "undefined" && !!window.matchMedia
    ? window.matchMedia(QUERY).matches
    : false
}

/** One-off check, for code outside React render (event handlers, effects). */
export function prefersReducedMotion() {
  return getSnapshot()
}

/**
 * Live `prefers-reduced-motion: reduce` flag. Re-renders if the user changes
 * the OS setting while the page is open. Every JS-driven animation on the
 * site (parallax, rotating word, count-up, reveal) checks this.
 */
export function useReducedMotion() {
  return useSyncExternalStore(subscribe, getSnapshot, () => false)
}
