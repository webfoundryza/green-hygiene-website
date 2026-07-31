import { Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { formatZar, useCart } from "@/lib/cart"

export function CartDrawer() {
  const { lines, open, setOpen, subtotal, count, setQty, remove } = useCart()

  return (
    <>
      {/* backdrop */}
      <div
        className={`fixed inset-0 z-[60] bg-black/40 transition-opacity ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        onClick={() => setOpen(false)}
        aria-hidden
      />

      {/* panel */}
      <aside
        className={`fixed right-0 top-0 z-[70] flex h-full w-full max-w-md flex-col bg-background shadow-2xl transition-transform duration-300 ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
        role="dialog"
        aria-label="Shopping cart"
      >
        <div className="h-1.5 w-full brand-swoosh" />
        <div className="flex items-center justify-between border-b border-border px-5 py-4">
          <div className="flex items-center gap-2 font-semibold text-foreground">
            <ShoppingBag className="size-5 text-brand-green-deep" />
            Your order
            <span className="text-muted-foreground">({count})</span>
          </div>
          <button
            onClick={() => setOpen(false)}
            className="inline-flex size-9 items-center justify-center rounded-lg text-muted-foreground hover:bg-accent"
            aria-label="Close cart"
          >
            <X className="size-5" />
          </button>
        </div>

        {lines.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-3 px-6 text-center">
            <div className="flex size-14 items-center justify-center rounded-full bg-brand-green/10 text-brand-green-deep">
              <ShoppingBag className="size-6" />
            </div>
            <p className="font-medium text-foreground">Your cart is empty</p>
            <p className="text-sm text-muted-foreground">
              Add products from the shop to get started.
            </p>
          </div>
        ) : (
          <div className="flex-1 space-y-4 overflow-y-auto px-5 py-5">
            {lines.map((l) => (
              <div key={l.product.id} className="flex gap-3">
                <div className="min-w-0 flex-1">
                  <div className="font-medium leading-snug text-foreground">
                    {l.product.name}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {formatZar(l.product.price)} / {l.product.unit}
                  </div>
                  <div className="mt-2 inline-flex items-center rounded-full border border-border">
                    <button
                      onClick={() => setQty(l.product.id, l.qty - 1)}
                      className="inline-flex size-8 items-center justify-center rounded-full text-muted-foreground hover:text-foreground"
                      aria-label="Decrease quantity"
                    >
                      <Minus className="size-3.5" />
                    </button>
                    <span className="w-8 text-center text-sm font-medium">
                      {l.qty}
                    </span>
                    <button
                      onClick={() => setQty(l.product.id, l.qty + 1)}
                      className="inline-flex size-8 items-center justify-center rounded-full text-muted-foreground hover:text-foreground"
                      aria-label="Increase quantity"
                    >
                      <Plus className="size-3.5" />
                    </button>
                  </div>
                </div>
                <div className="flex flex-col items-end justify-between">
                  <div className="font-semibold text-foreground">
                    {formatZar(l.product.price * l.qty)}
                  </div>
                  <button
                    onClick={() => remove(l.product.id)}
                    className="text-muted-foreground hover:text-brand-raspberry"
                    aria-label={`Remove ${l.product.name}`}
                  >
                    <Trash2 className="size-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {lines.length > 0 && (
          <div className="border-t border-border px-5 py-5">
            <div className="flex items-center justify-between text-sm text-muted-foreground">
              <span>Subtotal (ex VAT)</span>
              <span className="text-base font-semibold text-foreground">
                {formatZar(subtotal)}
              </span>
            </div>
            <p className="mt-1 text-xs text-muted-foreground">
              VAT &amp; delivery calculated at checkout.
            </p>
            <Button className="mt-4 h-11 w-full rounded-full text-base">
              Checkout
            </Button>
            <p className="mt-3 text-center text-xs text-muted-foreground">
              Instant EFT &amp; card · or order on account
            </p>
          </div>
        )}
      </aside>
    </>
  )
}
