import { useState } from "react"
import { Link, useParams, useSearchParams } from "react-router-dom"
import { BatteryMedium, ChevronRight, Heart, Plus, RefreshCw, Sparkles } from "lucide-react"
import { categories, compatibilityFor, productGroupBySlug, type Product } from "@/data/products"
import { ProductImage } from "@/components/ProductImage"
import { ProductCard } from "@/components/ProductCard"
import { FinishPicker } from "@/components/FinishPicker"
import { Reveal } from "@/components/Reveal"
import { ForestCta, PageHero } from "@/components/PageParts"
import { HillDivider, LeafScatter, SectionEyebrow } from "@/components/nature"
import { useCart } from "@/lib/cart"
import { useWishlist } from "@/lib/wishlist"
import { formatZar } from "@/lib/format"
import { cn } from "@/lib/utils"

function RelatedGrid({
  id,
  eyebrow,
  title,
  intro,
  items,
}: {
  id: string
  eyebrow: string
  title: string
  intro?: string
  items: Product[]
}) {
  if (items.length === 0) return null
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className="scroll-mt-24 py-10">
      <SectionEyebrow>{eyebrow}</SectionEyebrow>
      <h2 id={`${id}-heading`} className="mt-2 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
        {title}
      </h2>
      {intro && <p className="mt-2 max-w-2xl text-muted-foreground">{intro}</p>}
      <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {items.map((p, i) => (
          <li key={p.id} className="h-full">
            <Reveal delay={(i % 4) * 60} className="h-full">
              <ProductCard product={p} />
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  )
}

/** One dispenser model: photos in every finish, price, and what goes with it. */
export function ProductPage() {
  const { group: slug = "" } = useParams()
  const [params] = useSearchParams()
  const group = productGroupBySlug(slug)
  const startIndex = Math.max(0, group?.variants.findIndex((v) => v.id === params.get("variant")) ?? 0)
  const [index, setIndex] = useState(startIndex)
  const { add } = useCart()
  const { has, toggle } = useWishlist()

  if (!group) {
    return (
      <PageHero
        id="product-heading"
        eyebrow="Shop"
        title="We couldn't find that product"
        intro="It may have been renamed or removed from the catalogue."
      >
        <Link
          to="/shop"
          className="mt-6 inline-flex h-11 items-center rounded-full bg-primary px-5 font-semibold text-primary-foreground"
        >
          Browse the shop
        </Link>
      </PageHero>
    )
  }

  const variant = group.variants[Math.min(index, group.variants.length - 1)]
  const category = categories.find((c) => c.id === group.category)
  const compat = compatibilityFor(group.group)
  const saved = has(variant.id)
  const batteryNames = compat.batteries.map((b) => b.name.replace(/\s*–.*$/, ""))

  return (
    <>
      <section aria-labelledby="product-heading" className="relative overflow-hidden bg-[#f6faf3] pb-24 pt-8 sm:pb-28 sm:pt-10">
        <LeafScatter className="-right-4 top-6 w-28" opacity={0.4} />
        <div className="relative mx-auto max-w-[1300px] px-4 sm:px-8">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1 text-sm text-muted-foreground">
            <Link to="/shop" className="hover:text-brand-green-ink">
              Shop
            </Link>
            {category && (
              <>
                <ChevronRight className="size-3.5" aria-hidden />
                <Link to={{ pathname: "/shop", search: `?category=${category.id}` }} className="hover:text-brand-green-ink">
                  {category.label}
                </Link>
              </>
            )}
            <ChevronRight className="size-3.5" aria-hidden />
            <span aria-current="page" className="text-foreground">
              {group.groupName}
            </span>
          </nav>

          <div className="mt-6 grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-16 [&>*]:min-w-0">
            {/* gallery */}
            <div>
              <div className="relative overflow-hidden rounded-[2rem] bg-white shadow-xl shadow-black/[0.06] ring-1 ring-border">
                <div className="h-2 w-full brand-swoosh" aria-hidden />
                <div className="aspect-square">
                  <ProductImage
                    key={variant.id}
                    src={variant.image}
                    alt={`${group.brand} ${variant.name}`}
                    category={group.category}
                    priority
                    className="animate-page-in p-8"
                  />
                </div>
                {variant.tag && (
                  <span className="absolute left-4 top-6 rounded-full bg-brand-green-ink px-3 py-1 text-xs font-semibold text-white">
                    {variant.tag}
                  </span>
                )}
              </div>
              {group.variants.length > 1 && (
                <ul className="mt-4 flex flex-wrap gap-3" aria-label="Finishes">
                  {group.variants.map((v, i) => (
                    <li key={v.id}>
                      <button
                        type="button"
                        onClick={() => setIndex(i)}
                        aria-pressed={i === index}
                        aria-label={`Show ${v.name}`}
                        className={cn(
                          "size-20 overflow-hidden rounded-2xl bg-white ring-2 transition-all",
                          i === index ? "ring-brand-green-ink" : "ring-border hover:ring-brand-green/50"
                        )}
                      >
                        <ProductImage src={v.image} alt="" category={group.category} compact />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* details */}
            <div>
              <p className="text-sm font-semibold uppercase tracking-wider text-brand-green-ink">{group.brand}</p>
              <h1 id="product-heading" className="mt-2 text-3xl font-semibold leading-tight tracking-tight text-foreground sm:text-4xl">
                {group.groupName}
              </h1>
              <p className="mt-3 text-lg leading-relaxed text-muted-foreground">{group.spec}</p>

              <div className="mt-6">
                <FinishPicker group={group} index={index} onSelect={setIndex} size="lg" />
              </div>

              <div className="mt-6 flex flex-wrap items-end gap-x-6 gap-y-2">
                <p className="text-3xl font-semibold tabular-nums text-foreground">{formatZar(variant.price)}</p>
                <p className="pb-1 text-sm text-muted-foreground">
                  incl. VAT · code {variant.code}
                  {group.capacity ? ` · ${group.capacity}` : ""}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => add(variant)}
                  className="inline-flex h-12 items-center gap-2 rounded-full bg-primary px-6 text-base font-semibold text-primary-foreground transition-colors hover:bg-[#276a1d]"
                >
                  <Plus className="size-4" aria-hidden />
                  Add to cart
                </button>
                <button
                  type="button"
                  onClick={() => toggle(variant.id)}
                  aria-pressed={saved}
                  className="inline-flex h-12 items-center gap-2 rounded-full border border-border bg-white px-5 font-semibold text-foreground transition-colors hover:border-brand-raspberry hover:text-brand-raspberry"
                >
                  <Heart className={cn("size-4", saved && "fill-brand-raspberry text-brand-raspberry")} aria-hidden />
                  {saved ? "Saved" : "Save for reorder"}
                </button>
              </div>

              {/* what goes with it */}
              {(compat.refills.length > 0 || compat.batteries.length > 0) && (
                <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                  {compat.refills.length > 0 && (
                    <li>
                      <a href="#refills" className="flex items-center gap-3 rounded-2xl bg-white p-4 ring-1 ring-border transition-shadow hover:shadow-md">
                        <span className="flex size-10 items-center justify-center rounded-xl bg-brand-green/10 text-brand-green-ink">
                          <RefreshCw className="size-5" aria-hidden />
                        </span>
                        <span>
                          <span className="block font-semibold text-foreground">
                            {compat.refills.length} {compat.refills.length === 1 ? "refill fits" : "refills fit"}
                          </span>
                          <span className="block text-sm text-muted-foreground">See them below</span>
                        </span>
                      </a>
                    </li>
                  )}
                  {compat.batteries.length > 0 && (
                    <li>
                      <a href="#batteries" className="flex items-center gap-3 rounded-2xl bg-white p-4 ring-1 ring-border transition-shadow hover:shadow-md">
                        <span className="flex size-10 items-center justify-center rounded-xl bg-[#5bc2e7]/15 text-[#1a6f93]">
                          <BatteryMedium className="size-5" aria-hidden />
                        </span>
                        <span>
                          <span className="block font-semibold text-foreground">Runs on {batteryNames.join(" / ")}</span>
                          <span className="block text-sm text-muted-foreground">Battery options below</span>
                        </span>
                      </a>
                    </li>
                  )}
                </ul>
              )}
            </div>
          </div>
        </div>
        <HillDivider fill="#ffffff" shape="rolling" />
      </section>

      <div className="mx-auto max-w-[1300px] px-4 pb-36 sm:px-8 sm:pb-44">
        <RelatedGrid
          id="refills"
          eyebrow="Refills that fit"
          title={`Keep your ${group.groupName.toLowerCase()} stocked`}
          intro="These are made for this dispenser. Add them to your order now, or save them to your wishlist for quick reorders."
          items={compat.refills}
        />
        <RelatedGrid
          id="batteries"
          eyebrow="Batteries"
          title="Battery options"
          intro={`This dispenser is battery-powered and takes ${batteryNames.join(" / ")}. Keep spares on hand so it never stops working.`}
          items={compat.batteries}
        />
        <RelatedGrid
          id="care"
          eyebrow="Keep it looking new"
          title="Care for steel finishes"
          items={compat.care}
        />
        {compat.refills.length === 0 && compat.batteries.length === 0 && (
          <p className="flex items-center gap-2 py-10 text-muted-foreground">
            <Sparkles className="size-4 text-brand-green-ink" aria-hidden />
            This product doesn&apos;t need refills or batteries.
          </p>
        )}
        <ForestCta
          className="mt-10"
          title="Need help choosing?"
          body="Tell us about your washrooms and we'll recommend the right dispensers, refills and servicing plan."
        />
      </div>
    </>
  )
}
