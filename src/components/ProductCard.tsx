import { Heart, Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { type Product } from "@/data/products"
import { formatZar, useCart } from "@/lib/cart"
import { useWishlist } from "@/lib/wishlist"

export function ProductCard({ product }: { product: Product }) {
  const { add } = useCart()
  const { has, toggle } = useWishlist()
  const saved = has(product.id)

  return (
    <Card className="group flex h-full flex-col overflow-hidden border-border transition-all hover:-translate-y-1 hover:shadow-lg">
      <div className="relative aspect-square bg-white">
        <img
          src={product.image}
          alt={product.name}
          className="size-full object-contain p-4"
          loading="lazy"
        />
        <button
          onClick={() => toggle(product.id)}
          aria-pressed={saved}
          aria-label={
            saved
              ? `Remove ${product.name} from wishlist`
              : `Save ${product.name} for reorder`
          }
          className="absolute right-3 top-3 flex size-9 items-center justify-center rounded-full bg-background/90 text-muted-foreground shadow-sm transition-colors hover:text-brand-raspberry"
        >
          <Heart
            className={`size-4.5 ${saved ? "fill-brand-raspberry text-brand-raspberry" : ""}`}
          />
        </button>
      </div>
      <CardContent className="flex flex-1 flex-col px-5">
        <div className="text-xs font-semibold uppercase tracking-wider text-brand-green-deep">
          {product.brand}
        </div>
        <h3 className="mt-1 font-semibold leading-snug text-foreground">
          {product.name}
        </h3>
        <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">
          {product.spec}
        </p>
        <div className="mt-4 flex items-end justify-between gap-3 pt-1">
          <div>
            <div className="text-lg font-semibold text-foreground">
              {formatZar(product.price)}
            </div>
            <div className="text-xs text-muted-foreground">
              ex VAT · code {product.code}
            </div>
          </div>
          <Button
            size="sm"
            className="rounded-full"
            onClick={() => add(product)}
            aria-label={`Add ${product.name} to cart`}
          >
            <Plus className="size-4" />
            Add
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
