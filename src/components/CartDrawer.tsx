import { useEffect, useRef } from "react"
import { Clock, Mail, Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react"
import { Link } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { ProductImage } from "@/components/ProductImage"
import { company } from "@/data/site"
import { useCart, type CartLine } from "@/lib/cart"
import { formatZar } from "@/lib/format"

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'

function orderEmailHref(lines: CartLine[], subtotal: number) {
  const body = [
    "Hi Green Hygiene, I'd like a quote for the following:",
    "",
    ...lines.map((l) => `- ${l.qty} × ${l.product.name} (code ${l.product.code}) @ ${formatZar(l.product.price)}`),
    "",
    `Subtotal (incl. VAT, excl. delivery): ${formatZar(subtotal)}`,
    "",
    "Company:",
    "Delivery address:",
    "Phone:",
  ].join("\n")
  return `mailto:${company.email}?subject=${encodeURIComponent("Order / quote request")}&body=${encodeURIComponent(body)}`
}

/**
 * Cart drawer (modal dialog). Escape or the backdrop closes it, focus is
 * trapped while open and returned to the trigger on close, and the closed
 * panel is `inert` so it is out of the tab order.
 *
 * Online checkout is NOT connected yet (payment provider not chosen), so the
 * Checkout button is disabled with a "coming soon" note and an email-quote
 * fallback.
 */
export function CartDrawer() {
  const { lines, open, setOpen, subtotal, count, setQty, remove } = useCart()
  const panelRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const returnTo = useRef<HTMLElement | null>(null)

  useEffect(() => {
    if (!open) return
    returnTo.current = document.activeElement as HTMLElement | null
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    requestAnimationFrame(() => closeRef.current?.focus())

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.stopPropagation()
        setOpen(false)
        return
      }
      if (e.key !== "Tab" || !panelRef.current) return
      const items = [...panelRef.current.querySelectorAll<HTMLElement>(FOCUSABLE)]
      if (items.length === 0) return
      const first = items[0]
      const last = items[items.length - 1]
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }
    document.addEventListener("keydown", onKey)
    return () => {
      document.removeEventListener("keydown", onKey)
      document.body.style.overflow = prevOverflow
      returnTo.current?.focus?.()
    }
  }, [open, setOpen])

  return (
    <>
      <div
        className={`fixed inset-0 z-[60] bg-black/45 transition-opacity motion-reduce:transition-none ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        onClick={() => setOpen(false)}
        aria-hidden
      />

      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart-title"
        inert={!open}
        // visible immediately on open (so focus can move in); hidden only
        // after the slide-out finishes on close
        style={{ transition: open ? "transform 300ms ease" : "transform 300ms ease, visibility 0s linear 300ms" }}
        className={`fixed right-0 top-0 z-[70] flex h-full w-full max-w-md flex-col bg-background shadow-2xl motion-reduce:!transition-none ${
          open ? "visible translate-x-0" : "invisible translate-x-full"
        }`}
      >
        <div className="h-1.5 w-full brand-swoosh" aria-hidden />
        <div className="flex items-center justify-between border-b border-border px-5 py-4">
          <h2 id="cart-title" className="flex items-center gap-2 font-semibold text-foreground">
            <ShoppingBag className="size-5 text-brand-green-ink" aria-hidden />
            Your order
            <span className="text-muted-foreground">
              ({count} {count === 1 ? "item" : "items"})
            </span>
          </h2>
          <button
            ref={closeRef}
            type="button"
            onClick={() => setOpen(false)}
            className="inline-flex size-10 items-center justify-center rounded-lg text-muted-foreground hover:bg-accent hover:text-foreground"
            aria-label="Close cart"
          >
            <X className="size-5" />
          </button>
        </div>

        {lines.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-3 px-6 text-center">
            <div className="flex size-14 items-center justify-center rounded-full bg-brand-green/10 text-brand-green-ink">
              <ShoppingBag className="size-6" aria-hidden />
            </div>
            <p className="font-medium text-foreground">Your cart is empty</p>
            <p className="text-sm text-muted-foreground">Add products from the shop to get started.</p>
            <Button render={<Link to="/shop" />} nativeButton={false} variant="outline" className="mt-2 rounded-full" onClick={() => setOpen(false)}>
              Browse the shop
            </Button>
          </div>
        ) : (
          <ul className="flex-1 space-y-4 overflow-y-auto px-5 py-5" aria-label="Items in your order">
            {lines.map((l) => (
              <li key={l.product.id} className="flex gap-3">
                <div className="size-16 shrink-0 overflow-hidden rounded-xl border border-border bg-white">
                  <ProductImage src={l.product.image} alt="" category={l.product.category} compact />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="font-medium leading-snug text-foreground">{l.product.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {formatZar(l.product.price)} / {l.product.unit} · incl. VAT
                  </p>
                  <div className="mt-2 inline-flex items-center rounded-full border border-border">
                    <button
                      type="button"
                      onClick={() => setQty(l.product.id, l.qty - 1)}
                      className="inline-flex size-9 items-center justify-center rounded-full text-muted-foreground hover:text-foreground"
                      aria-label={`Decrease quantity of ${l.product.name}`}
                    >
                      <Minus className="size-3.5" />
                    </button>
                    <span className="w-8 text-center text-sm font-medium tabular-nums" aria-live="polite">
                      <span className="sr-only">Quantity </span>
                      {l.qty}
                    </span>
                    <button
                      type="button"
                      onClick={() => setQty(l.product.id, l.qty + 1)}
                      className="inline-flex size-9 items-center justify-center rounded-full text-muted-foreground hover:text-foreground"
                      aria-label={`Increase quantity of ${l.product.name}`}
                    >
                      <Plus className="size-3.5" />
                    </button>
                  </div>
                </div>
                <div className="flex flex-col items-end justify-between">
                  <p className="font-semibold tabular-nums text-foreground">{formatZar(l.product.price * l.qty)}</p>
                  <button
                    type="button"
                    onClick={() => remove(l.product.id)}
                    className="inline-flex size-9 items-center justify-center rounded-full text-muted-foreground hover:text-brand-raspberry"
                    aria-label={`Remove ${l.product.name}`}
                  >
                    <Trash2 className="size-4" />
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}

        {lines.length > 0 && (
          <div className="border-t border-border px-5 py-5">
            <div className="flex items-center justify-between text-sm text-muted-foreground">
              <span>Subtotal (incl. VAT)</span>
              <span className="text-base font-semibold tabular-nums text-foreground">{formatZar(subtotal)}</span>
            </div>
            <p className="mt-1 text-xs text-muted-foreground">Delivery is confirmed with your quote.</p>

            <Button disabled aria-describedby="checkout-soon" className="mt-4 h-11 w-full rounded-full text-base">
              <Clock className="size-4" aria-hidden />
              Checkout — coming soon
            </Button>
            <p id="checkout-soon" className="mt-2 text-center text-xs text-muted-foreground">
              Online payment by card or Instant EFT is coming soon. For now, send us your order and we'll reply with a quote.
            </p>
            <Button
              render={<a href={orderEmailHref(lines, subtotal)} />}
              nativeButton={false}
              variant="outline"
              className="mt-3 h-11 w-full rounded-full text-base"
            >
              <Mail className="size-4" aria-hidden />
              Email this order for a quote
            </Button>
          </div>
        )}
      </div>
    </>
  )
}
