import { useEffect, useState } from "react"
import { useReducedMotion } from "@/lib/motion"
import { cn } from "@/lib/utils"

/**
 * Cycles through `words` once and settles on the last one. A single pass
 * keeps the motion under five seconds (WCAG 2.2.2), so no pause control is
 * needed. With reduced motion it shows the final word straight away.
 *
 * The visual word is aria-hidden; give the heading an sr-only full sentence.
 */
export function RotatingWord({
  words,
  interval = 1100,
  className,
}: {
  words: string[]
  interval?: number
  className?: string
}) {
  const reduced = useReducedMotion()
  const last = Math.max(0, words.length - 1)
  const [i, setI] = useState(0)

  useEffect(() => {
    if (reduced || i >= last) return
    const t = setTimeout(() => setI((n) => n + 1), interval)
    return () => clearTimeout(t)
  }, [i, last, interval, reduced])

  const index = reduced ? last : i
  return (
    // className (e.g. a background-clip gradient) goes on the animated span
    // itself: background-clip:text does not paint through an inline-block child.
    <span aria-hidden>
      <span key={index} className={cn("inline-block animate-word-in", className)}>
        {words[index]}
      </span>
    </span>
  )
}
