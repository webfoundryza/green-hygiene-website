import { createElement } from "react"
import { ImageOff } from "lucide-react"
import { categories, localImage, refillCategories, type CategoryId } from "@/data/products"
import { cn } from "@/lib/utils"
import { asset } from "@/lib/asset"

const categoryIcon = new Map(
  [...categories, ...refillCategories].map((c) => [c.id, c.icon])
)

/**
 * Product photo, or the branded placeholder tile when no confirmed local
 * photo exists. Remote (supplier) URLs are never rendered — see localImage().
 */
export function ProductImage({
  src,
  alt,
  category,
  className,
  compact = false,
  priority = false,
}: {
  /** the page's main image: load immediately at high priority (helps LCP) */
  priority?: boolean
  src?: string
  alt: string
  category: CategoryId
  className?: string
  /** Small thumbnail variant (cart drawer). */
  compact?: boolean
}) {
  const local = localImage(src)
  if (local) {
    return (
      <img
        src={asset(local)}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        decoding="async"
        width={600}
        height={600}
        className={cn("size-full object-contain", compact ? "p-1" : "p-5", className)}
      />
    )
  }

  return (
    <div
      role="img"
      aria-label={`${alt} — photo coming soon`}
      className={cn(
        "relative flex size-full flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-brand-green/10 via-white to-brand-blue/10",
        className
      )}
    >
      <div className="absolute inset-x-0 top-0 h-1 brand-swoosh opacity-70" aria-hidden />
      <img
        src={asset("/brand/emblem.png")}
        alt=""
        aria-hidden
        width={68}
        height={80}
        className={cn(
          "absolute opacity-[0.07]",
          compact ? "size-10" : "-bottom-6 -right-4 h-40 w-auto"
        )}
      />
      <span
        className={cn(
          "flex items-center justify-center rounded-2xl bg-white text-brand-green-ink shadow-sm ring-1 ring-brand-green/15",
          compact ? "size-8 rounded-lg" : "size-16"
        )}
        aria-hidden
      >
        {createElement(categoryIcon.get(category) ?? ImageOff, { className: compact ? "size-4" : "size-7" })}
      </span>
      {!compact && (
        <span className="mt-3 text-xs font-medium text-muted-foreground" aria-hidden>
          Photo coming soon
        </span>
      )}
    </div>
  )
}
