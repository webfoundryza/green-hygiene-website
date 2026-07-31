import { useEffect, useState } from "react"
import { Check } from "lucide-react"
import { useCart } from "@/lib/cart"

export function CartToast() {
  const { notice, setOpen } = useCart()
  const [show, setShow] = useState(false)

  useEffect(() => {
    if (!notice) return
    setShow(true)
    const t = setTimeout(() => setShow(false), 2800)
    return () => clearTimeout(t)
  }, [notice?.key])

  return (
    <div
      className={`pointer-events-none fixed inset-x-0 top-20 z-[80] flex justify-center px-4 transition-all duration-300 ${
        show ? "translate-y-0 opacity-100" : "-translate-y-3 opacity-0"
      }`}
    >
      {notice && (
        <div className="pointer-events-auto flex items-center gap-3 rounded-full border border-border bg-background/95 px-4 py-2.5 shadow-lg backdrop-blur">
          <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-brand-green/12 text-brand-green-deep">
            <Check className="size-4" />
          </span>
          <span className="text-sm font-medium text-foreground">
            Added <span className="text-muted-foreground">· {notice.name}</span>
          </span>
          <button
            onClick={() => setOpen(true)}
            className="text-sm font-semibold text-brand-green-deep hover:underline"
          >
            View cart
          </button>
        </div>
      )}
    </div>
  )
}
