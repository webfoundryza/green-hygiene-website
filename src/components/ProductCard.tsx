import { Heart, Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Link } from "react-router-dom"
import { dispensersForRefill, type Product } from "@/data/products"
import { useCart } from "@/lib/cart"
import { formatZar } from "@/lib/format"
import { ProductImage } from "@/components/ProductImage"
import { useWishlist } from "@/lib/wishlist"

export function ProductCard({ product }: { product: Product }) {
  const { add } = useCart()
  const { has, toggle } = useWishlist()
  const saved = has(product.id)
  const fits = dispensersForRefill(product.id)

  return (
    <Card className="group flex h-full flex-col overflow-hidden border-border transition-[transform,box-shadow] duration-300 hover:shadow-lg motion-safe:hover:-translate-y-1">
      <div className="relative aspect-[4/3] overflow-hidden bg-white sm:aspect-square">
        <ProductImage
          src={product.image}
          alt={`${product.brand} ${product.name}`}
          category={product.category}
          className="transition-transform duration-500 motion-safe:group-hover:scale-[1.03]"
        />
        <button
          type="button"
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
        <div className="text-xs font-semibold uppercase tracking-wider text-brand-green-ink">
          {product.brand}
        </div>
        <h3 className="mt-1 font-semibold leading-snug text-foreground">
          {product.name}
        </h3>
        <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">
          {product.spec}
        </p>
        {fits.length > 0 && (
          <p className="mt-2 text-xs text-muted-foreground">
            Fits:{" "}
            {fits.slice(0, 2).map((g, i) => (
              <span key={g.group}>
                {i > 0 && ", "}
                <Link to={`/shop/${g.group}`} className="font-medium text-brand-green-ink underline-offset-2 hover:underline">
                  {g.groupName}
                </Link>
              </span>
            ))}
            {fits.length > 2 && ` +${fits.length - 2} more`}
          </p>
        )}
        <div className="mt-4 flex items-end justify-between gap-3 pt-1">
          <div>
            <div className="text-lg font-semibold text-foreground">
              {formatZar(product.price)}
            </div>
            <div className="text-xs text-muted-foreground">
              incl. VAT · {product.unit} · code {product.code}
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
