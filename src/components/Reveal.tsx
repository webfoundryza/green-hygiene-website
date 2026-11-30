import { type ReactNode } from "react"
import { useInView } from "@/lib/useInView"
import { useReducedMotion } from "@/lib/motion"
import { cn } from "@/lib/utils"

/**
 * Fades + slides its children up the first time they scroll into view.
 * With reduced motion the content is shown immediately, unanimated.
 */
export function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode
  delay?: number
  className?: string
}) {
  const reduced = useReducedMotion()
  const { ref, inView } = useInView<HTMLDivElement>()
  const shown = reduced || inView

  return (
    <div
      ref={ref}
      className={cn(
        !reduced && "transition-[opacity,transform] duration-700 ease-out",
        shown ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0",
        className
      )}
      style={{ transitionDelay: shown && !reduced ? `${Math.min(delay, 400)}ms` : "0ms" }}
    >
      {children}
    </div>
  )
}
