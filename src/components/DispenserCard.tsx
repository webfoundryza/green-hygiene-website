import { useState } from "react"
import { Heart, Plus, RefreshCw } from "lucide-react"
import { Link } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { finishMeta, type Finish, type ProductGroup } from "@/data/products"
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

  const isStandard = group.variants.every((v) => v.finish === "standard")
  const plasticVariants = group.variants.filter((v) => finishMeta[v.finish].body === "plastic")
  const steelVariants   = group.variants.filter((v) => finishMeta[v.finish].body === "steel")
  const hasBothBodies   = plasticVariants.length > 0 && steelVariants.length > 0
  const selectedBody    = finishMeta[variant.finish].body

  return (
    <Card className="group/card flex h-full flex-col overflow-hidden border-border transition-[transform,box-shadow] duration-300 hover:shadow-lg motion-safe:hover:-translate-y-1">
      {/* image area */}
      <div className="relative aspect-square overflow-hidden bg-white">
        <ProductImage
          src={variant.image}
          alt={`${group.brand} ${variant.name}`}
          category={group.category}
          className="transition-transform duration-500 motion-safe:group-hover/card:scale-[1.03]"
        />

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
            to="/refills"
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
          {group.groupName}
        </h3>
        <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">
          {group.spec}
        </p>

        {/* finish selector — hidden for single-variant standard products */}
        {!isStandard && (
        <div className="mt-4">
          <div className="text-xs font-medium text-muted-foreground">
            Finish:{" "}
            <span className="text-foreground">{finishMeta[variant.finish].label}</span>
            {hasBothBodies && (
              <span
                className={`ml-1.5 inline-flex items-center rounded-full px-1.5 py-0.5 text-[10px] font-semibold ${
                  selectedBody === "steel"
                    ? "bg-slate-100 text-slate-600"
                    : "bg-sky-50 text-sky-700"
                }`}
              >
                {selectedBody === "steel" ? "Steel body" : "Plastic body"}
              </span>
            )}
          </div>

          {hasBothBodies ? (
            <div className="mt-2 space-y-1.5">
              {plasticVariants.length > 0 && (
                <div>
                  <p className="mb-1 text-[11px] font-medium uppercase tracking-wider text-muted-foreground">Plastic</p>
                  <div className="flex flex-wrap gap-1.5">
                    {plasticVariants.map((v) => {
                      const i = group.variants.indexOf(v)
                      return (
                        <FinishSwatch key={v.id} v={v} active={i === idx} onClick={() => setIdx(i)} />
                      )
                    })}
                  </div>
                </div>
              )}
              {steelVariants.length > 0 && (
                <div>
                  <p className="mb-1 text-[11px] font-medium uppercase tracking-wider text-muted-foreground">Steel</p>
                  <div className="flex flex-wrap gap-1.5">
                    {steelVariants.map((v) => {
                      const i = group.variants.indexOf(v)
                      return (
                        <FinishSwatch key={v.id} v={v} active={i === idx} onClick={() => setIdx(i)} />
                      )
                    })}
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="mt-2 flex flex-wrap gap-1.5">
              {group.variants.map((v, i) => (
                <FinishSwatch key={v.id} v={v} active={i === idx} onClick={() => setIdx(i)} />
              ))}
            </div>
          )}
        </div>
        )}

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

function FinishSwatch({
  v,
  active,
  onClick,
}: {
  v: { id: string; finish: Finish; name: string }
  active: boolean
  onClick: () => void
}) {
  const meta = finishMeta[v.finish]
  return (
    <button
      onClick={onClick}
      title={meta.label}
      aria-label={`${meta.label} finish`}
      aria-pressed={active}
      type="button"
      className={`size-8 rounded-full border-2 transition-all ${
        active
          ? "border-brand-green-ink ring-2 ring-brand-green-ink/30"
          : "border-border hover:border-brand-green/50"
      }`}
      style={{ background: meta.swatch }}
    />
  )
}
