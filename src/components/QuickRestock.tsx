import { useState } from "react"
import { Check, Droplets, Hand, Plus, ScrollText, SprayCan } from "lucide-react"
import { refillProducts, type CategoryId, type Product } from "@/data/products"
import { useCart } from "@/lib/cart"
import { formatZar } from "@/lib/format"
import { cn } from "@/lib/utils"

// One everyday essential from each of these categories (first in catalogue order).
const PICKS: { category: CategoryId; icon: typeof Droplets }[] = [
  { category: "soap-refills", icon: Droplets },
  { category: "paper-refills", icon: Hand },
  { category: "toilet-paper", icon: ScrollText },
  { category: "sanitiser-refills", icon: SprayCan },
]

const items = PICKS.map((p) => ({ ...p, product: refillProducts.find((r) => r.category === p.category) })).filter(
  (p): p is { category: CategoryId; icon: typeof Droplets; product: Product } => !!p.product
)

/** Dark-surface card: add the everyday refills to the cart in one tap each. */
export function QuickRestock({ className }: { className?: string }) {
  const { add } = useCart()
  const [justAdded, setJustAdded] = useState<string | null>(null)

  return (
    <div className={cn("rounded-3xl border border-white/10 bg-white/[0.05] p-5 text-white sm:p-6", className)}>
      <p className="text-sm font-semibold uppercase tracking-wider text-brand-lime">Quick restock</p>
      <h2 className="mt-1 text-xl font-semibold">The everyday essentials</h2>
      <p className="mt-1 text-sm text-forest-muted">Add the refills most washrooms get through, in one tap each.</p>
      <ul className="mt-4 divide-y divide-white/10">
        {items.map(({ product, icon: Icon }) => {
          const added = justAdded === product.id
          return (
            <li key={product.id} className="flex items-center gap-3 py-3">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-brand-lime">
                <Icon className="size-5" aria-hidden />
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium">{product.name}</p>
                <p className="text-xs text-forest-muted">
                  {formatZar(product.price)} · incl. VAT · {product.unit}
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  add(product)
                  setJustAdded(product.id)
                  window.setTimeout(() => setJustAdded((id) => (id === product.id ? null : id)), 1600)
                }}
                className={cn(
                  "inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full px-3.5 text-sm font-semibold transition-colors",
                  added ? "bg-white text-forest" : "bg-brand-lime text-forest hover:bg-[#a3d65a]"
                )}
                aria-label={`Add ${product.name} to cart`}
              >
                {added ? <Check className="size-4" aria-hidden /> : <Plus className="size-4" aria-hidden />}
                {added ? "Added" : "Add"}
              </button>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
