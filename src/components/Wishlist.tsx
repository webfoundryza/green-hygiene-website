import { Link } from "react-router-dom"
import { Heart, ShoppingCart, Trash2 } from "lucide-react"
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
    <section className="scroll-mt-20 py-20 sm:py-28">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-brand-green-deep">
            Saved for reorder
          </p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Your wishlist
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">
            Keep the products you order regularly in one place — then refill your
            cart in a single click next time you run low.
          </p>
        </div>

        {saved.length === 0 ? (
          <div className="mx-auto mt-14 flex max-w-md flex-col items-center rounded-2xl border border-border bg-card p-10 text-center">
            <div className="flex size-14 items-center justify-center rounded-full bg-brand-green/10 text-brand-green-deep">
              <Heart className="size-6" />
            </div>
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
            <div className="mt-12 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border bg-card px-5 py-4">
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
  )
}
