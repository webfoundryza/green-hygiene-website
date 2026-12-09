import { useState } from "react"
import { Heart, Plus, RefreshCw } from "lucide-react"
import { Link } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { compatibilityFor, type ProductGroup } from "@/data/products"
import { FinishPicker } from "@/components/FinishPicker"
import { useCart } from "@/lib/cart"
import { formatZar } from "@/lib/format"
import { ProductImage } from "@/components/ProductImage"
import { useWishlist } from "@/lib/wishlist"

export function DispenserCard({ group }: { group: ProductGroup }) {
  const { add } = useCart()
  const { has, toggle } = useWishlist()
  const [idx, setIdx] = useState(0)

  const variant = group.variants[idx]
  const saved = has(variant.id)
  const minPrice = Math.min(...group.variants.map((v) => v.price))
  const productHref = `/shop/${group.group}?variant=${variant.id}`
  const compat = compatibilityFor(group.group)


  return (
    <Card className="group/card flex h-full flex-col overflow-hidden border-border transition-[transform,box-shadow] duration-300 hover:shadow-lg motion-safe:hover:-translate-y-1">
      {/* image area */}
      <div className="relative aspect-[4/3] overflow-hidden bg-white sm:aspect-square">
        <Link to={productHref} tabIndex={-1} aria-hidden className="block size-full">
          <ProductImage
            src={variant.image}
            alt={`${group.brand} ${variant.name}`}
            category={group.category}
            className="transition-transform duration-500 motion-safe:group-hover/card:scale-[1.03]"
          />
        </Link>

        {/* tag badge */}
        {variant.tag && (
          <span className="absolute left-3 top-3 rounded-full bg-brand-green-ink px-2.5 py-1 text-xs font-semibold text-white shadow-sm">
            {variant.tag}
          </span>
        )}

        {/* wishlist */}
        <button
          type="button"
          onClick={() => toggle(variant.id)}
          aria-pressed={saved}
          aria-label={saved ? `Remove ${variant.name} from wishlist` : `Save ${variant.name} for reorder`}
          className="absolute right-3 top-3 flex size-9 items-center justify-center rounded-full bg-background/90 text-muted-foreground shadow-sm transition-colors hover:text-brand-raspberry"
        >
          <Heart className={`size-4.5 ${saved ? "fill-brand-raspberry text-brand-raspberry" : ""}`} />
        </button>

        {/* "Need a refill?" hover overlay — only when refillHint is set */}
        {group.refillHint && (
          <Link
            to={{ pathname: `/shop/${group.group}`, hash: "#refills" }}
            className="absolute inset-x-0 bottom-0 flex translate-y-full items-center justify-center gap-1.5 bg-brand-green-ink/95 py-2.5 text-xs font-semibold text-white opacity-0 backdrop-blur-sm transition-all duration-200 group-hover/card:translate-y-0 group-hover/card:opacity-100 focus-visible:translate-y-0 focus-visible:opacity-100"
            aria-label={group.refillHint}
          >
            <RefreshCw className="size-3.5" />
            {group.refillHint}
          </Link>
        )}
      </div>

      <CardContent className="flex flex-1 flex-col px-5">
        <div className="text-xs font-semibold uppercase tracking-wider text-brand-green-ink">
          {group.brand}
        </div>
        <h3 className="mt-1 font-semibold leading-snug text-foreground">
          <Link to={productHref} className="hover:text-brand-green-ink">
            {group.groupName}
          </Link>
        </h3>
        <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">
          {group.spec}
        </p>
        {(compat.refills.length > 0 || compat.batteries.length > 0) && (
          <p className="mt-2 flex flex-wrap gap-1.5 text-[11px] font-semibold">
            {compat.refills.length > 0 && (
              <span className="rounded-full bg-brand-green/10 px-2 py-0.5 text-brand-green-ink">
                {compat.refills.length} {compat.refills.length === 1 ? "refill" : "refills"} that fit
              </span>
            )}
            {compat.batteries.length > 0 && (
              <span className="rounded-full bg-[#5bc2e7]/15 px-2 py-0.5 text-[#1a6f93]">
                Battery: {compat.batteries.map((b) => b.name.split(" ")[0]).join(" / ")}
              </span>
            )}
          </p>
        )}

        <div className="mt-4">
          <FinishPicker group={group} index={idx} onSelect={setIdx} />
        </div>

        <div className="mt-4 flex items-end justify-between gap-3 pt-1">
          <div>
            <div className="text-lg font-semibold text-foreground">
              {formatZar(variant.price)}
            </div>
            <div className="text-xs text-muted-foreground">
              incl. VAT · code {variant.code}
            </div>
          </div>
          <Button
            size="sm"
            className="rounded-full"
            onClick={() => add(variant)}
            aria-label={`Add ${variant.name} to cart`}
          >
            <Plus className="size-4" />
            Add
          </Button>
        </div>
        {group.variants.length > 1 && minPrice !== variant.price && (
          <div className="mt-1 text-xs text-muted-foreground">
            from {formatZar(minPrice)}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
