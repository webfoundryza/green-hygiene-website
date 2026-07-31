import { useEffect, useRef, useState } from "react"
import { useInView } from "@/lib/useInView"

/**
 * Counts up to a numeric value when scrolled into view, preserving any
 * suffix (e.g. "100%", "5+"). Non-numeric values (e.g. "Cape Town") render
 * as-is. Respects prefers-reduced-motion.
 */
export function CountUp({
  value,
  className,
}: {
  value: string
  className?: string
}) {
  const match = value.match(/^(\d[\d,.]*)(.*)$/)
  const target = match ? parseFloat(match[1].replace(/,/g, "")) : null
  const suffix = match ? match[2] : ""

  const { ref, inView } = useInView<HTMLSpanElement>(0.95)
  const [display, setDisplay] = useState(
    target === null ? value : `0${suffix}`
  )
  const started = useRef(false)

  useEffect(() => {
    if (target === null || !inView || started.current) return
    started.current = true

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches
    if (reduced) {
      setDisplay(`${target}${suffix}`)
      return
    }

    const duration = 1100
    const start = performance.now()
    const id = setInterval(() => {
      const p = Math.min(1, (performance.now() - start) / duration)
      const eased = 1 - Math.pow(1 - p, 3)
      setDisplay(`${Math.round(target * eased)}${suffix}`)
      if (p >= 1) clearInterval(id)
    }, 30)

    return () => clearInterval(id)
  }, [inView, target, suffix])

  return (
    <span ref={ref} className={className}>
      {display}
    </span>
  )
}
