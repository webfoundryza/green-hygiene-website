import { useEffect, useState } from "react"
import { Check } from "lucide-react"
import { useCart } from "@/lib/cart"

export function CartToast() {
  const { notice, setOpen } = useCart()
  const [dismissedKey, setDismissedKey] = useState<number | null>(null)
  const show = !!notice && notice.key !== dismissedKey

  useEffect(() => {
    if (!notice) return
    const t = setTimeout(() => setDismissedKey(notice.key), 2800)
    return () => clearTimeout(t)
  }, [notice])

  return (
    <div
      role="status"
      aria-live="polite"
      className={`pointer-events-none fixed inset-x-0 top-24 z-[80] flex justify-center px-4 transition-all duration-300 motion-reduce:transition-none ${
        show ? "translate-y-0 opacity-100" : "-translate-y-3 opacity-0"
      }`}
    >
      {notice && (
        <div className={`flex items-center gap-3 rounded-full border border-border bg-background/95 px-4 py-2.5 shadow-lg backdrop-blur ${show ? "pointer-events-auto" : ""}`}>
          <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-brand-green/15 text-brand-green-ink">
            <Check className="size-4" aria-hidden />
          </span>
          <span className="text-sm font-medium text-foreground">
            Added to cart <span className="text-muted-foreground">· {notice.name}</span>
          </span>
          {show && (
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="text-sm font-semibold text-brand-green-ink hover:underline"
            >
              View cart
            </button>
          )}
        </div>
      )}
    </div>
  )
}
