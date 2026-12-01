import { Link } from "react-router-dom"
import { ShoppingCart, Trash2 } from "lucide-react"
import { PageHero } from "@/components/PageParts"
import { MiniFruit } from "@/components/nature"
import { FRUIT_COLOURS } from "@/data/fruit"
import { Button } from "@/components/ui/button"
import { products, refillProducts } from "@/data/products"
import { ProductCard } from "@/components/ProductCard"
import { Reveal } from "@/components/Reveal"
import { useCart } from "@/lib/cart"
import { useWishlist } from "@/lib/wishlist"

export function Wishlist() {
  const { ids, count, clear } = useWishlist()
  const { add } = useCart()

  // preserve catalogue order, ignore any stale ids (dispensers + refills)
  const saved = [...products, ...refillProducts].filter((p) => ids.includes(p.id))

  const addAll = () => saved.forEach((p) => add(p))

  return (
    <>
    <PageHero
      id="wishlist-heading"
      eyebrow="Saved for reorder"
      title="Your wishlist"
      intro="Keep the products you order regularly in one place, then refill your cart in a single click next time you run low."
    />
    <section aria-label="Saved products" className="scroll-mt-20 pb-36 pt-4 sm:pb-44">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
        {saved.length === 0 ? (
          <div className="mx-auto mt-6 flex max-w-md flex-col items-center rounded-3xl bg-white p-10 text-center shadow-lg shadow-black/[0.04] ring-1 ring-border">
            <span className="flex gap-1.5" aria-hidden>
              {FRUIT_COLOURS.map((c) => (
                <MiniFruit key={c} colour={c} className="h-9 w-8" />
              ))}
            </span>
            <h2 className="mt-4 text-lg font-semibold text-foreground">
              Nothing saved yet
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Tap the heart on any product to save it here for quick reordering.
            </p>
            <Button
              render={<Link to="/shop" />}
              nativeButton={false}
              className="mt-6 rounded-full"
            >
              Browse the shop
            </Button>
          </div>
        ) : (
          <>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-white px-5 py-4 shadow-sm ring-1 ring-border">
              <p className="text-sm text-muted-foreground">
                <span className="font-semibold text-foreground">{count}</span>{" "}
                {count === 1 ? "item" : "items"} saved
              </p>
              <div className="flex flex-wrap gap-2">
                <Button
                  variant="outline"
                  className="rounded-full"
                  onClick={clear}
                >
                  <Trash2 className="size-4" />
                  Clear list
                </Button>
                <Button className="rounded-full" onClick={addAll}>
                  <ShoppingCart className="size-4" />
                  Add all to cart
                </Button>
              </div>
            </div>

            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {saved.map((p, i) => (
                <Reveal key={p.id} delay={i * 40} className="h-full">
                  <ProductCard product={p} />
                </Reveal>
              ))}
            </div>
          </>
        )}
      </div>
    </section>
    </>
  )
}
