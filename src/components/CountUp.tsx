import { useEffect, useState } from "react"
import { useInView } from "@/lib/useInView"
import { useReducedMotion } from "@/lib/motion"

/**
 * Counts up to a numeric value when scrolled into view, keeping any suffix
 * ("100%", "5+"). Non-numeric values ("Cape Town") render as-is. With
 * reduced motion the final value is shown immediately. Screen readers get
 * the final value via the sr-only copy.
 */
export function CountUp({ value, className }: { value: string; className?: string }) {
  const match = value.match(/^(\d[\d,.]*)(.*)$/)
  const target = match ? parseFloat(match[1].replace(/,/g, "")) : null
  const suffix = match ? match[2] : ""

  const reduced = useReducedMotion()
  const { ref, inView } = useInView<HTMLSpanElement>(0.95)
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    if (target === null || reduced || !inView) return
    const duration = 1100
    const start = performance.now()
    let frame = requestAnimationFrame(function tick(now) {
      const p = Math.min(1, (now - start) / duration)
      setCurrent(Math.round(target * (1 - Math.pow(1 - p, 3))))
      if (p < 1) frame = requestAnimationFrame(tick)
    })
    return () => cancelAnimationFrame(frame)
  }, [inView, target, reduced])

  const shown = target === null ? value : `${reduced ? target : current}${suffix}`
  return (
    <span ref={ref} className={className}>
      <span aria-hidden>{shown}</span>
      <span className="sr-only">{value}</span>
    </span>
  )
}
