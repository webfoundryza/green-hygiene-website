import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import { ArrowRight, Droplets, Hand, Phone, RefreshCw, ShoppingBasket, X } from "lucide-react"
import { company, landing } from "@/data/site"
import { FRUIT_COLOURS, fruitColour } from "@/data/fruit"
import { EMBLEM_PATHS } from "@/data/emblem"
import { useServiceSelection } from "@/lib/serviceSelection"
import { cn } from "@/lib/utils"

const card =
  "relative overflow-hidden rounded-3xl bg-white/90 text-left shadow-xl shadow-black/[0.06] ring-1 ring-border backdrop-blur"
// outer wrapper: positions the card and lets the vine sit outside its clipped corners
const wrap = "relative"

/** A small solid-colour emblem, matching the fruit on the tree. */
function MiniFruit({ colour, className }: { colour: string; className?: string }) {
  return (
    <svg viewBox="0 0 68 80" className={className} aria-hidden>
      {EMBLEM_PATHS.map((p) => (
        <path key={p.name} d={p.d} fill={colour} />
      ))}
    </svg>
  )
}

/** Decorative dashed vine with a leaf, linking a card to the tree (wide screens). */
function Vine({ side }: { side: "left" | "right" }) {
  return (
    <svg
      viewBox="0 0 90 60"
      className={cn(
        "pointer-events-none absolute top-1/2 z-0 hidden w-[110px] -translate-y-1/2 xl:block",
        side === "left" ? "-right-[104px]" : "-left-[104px] -scale-x-100"
      )}
      aria-hidden
    >
      <path d="M2 30 C 30 30, 46 12, 84 18" fill="none" stroke="#4faf3e" strokeWidth="2.5" strokeDasharray="5 6" strokeLinecap="round" />
      <path d="M44 22 C 50 14, 58 13, 62 16 C 58 22, 50 25, 44 22 Z" fill="#8dc63f" />
    </svg>
  )
}

const quickLinks = [
  { label: "Soap dispensers", to: { pathname: "/shop", search: "?category=soap" }, icon: Droplets },
  { label: "Paper towel", to: { pathname: "/shop", search: "?category=paper-towel" }, icon: Hand },
  { label: "Refills", to: "/refills", icon: RefreshCw },
]

export function ShopCard({ className }: { className?: string }) {
  return (
    <aside aria-labelledby="shop-card-title" className={cn(wrap, className)}>
      <Vine side="left" />
      <div className={card}>
      <div className="h-1.5 w-full brand-swoosh" aria-hidden />
      <div className="p-5 sm:p-6">
        <div className="flex items-start gap-4">
          <div className="size-20 shrink-0 overflow-hidden rounded-2xl bg-white ring-1 ring-border">
            <img
              src="/products/soap-1100/pure-white.jpg"
              alt=""
              width={600}
              height={600}
              loading="lazy"
              className="size-full object-contain p-1.5"
            />
          </div>
          <div className="min-w-0">
            <h2 id="shop-card-title" className="text-lg font-semibold text-foreground">
              {landing.shopTitle}
            </h2>
            <p className="mt-1 text-sm leading-snug text-muted-foreground">{landing.shopBody}</p>
          </div>
        </div>
        <ul className="mt-4 flex flex-wrap gap-2">
          {quickLinks.map((q) => (
            <li key={q.label}>
              <Link
                to={q.to}
                className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-border bg-background px-3 text-sm font-medium text-foreground transition-colors hover:border-brand-green-ink hover:text-brand-green-ink"
              >
                <q.icon className="size-3.5" aria-hidden />
                {q.label}
              </Link>
            </li>
          ))}
        </ul>
        <Link
          to="/shop"
          className="mt-5 inline-flex h-11 w-full items-center justify-center gap-2 rounded-full border-2 border-brand-green-ink px-5 text-sm font-semibold text-brand-green-ink transition-colors hover:bg-brand-green-ink hover:text-white"
        >
          {landing.shopCta}
          <ArrowRight className="size-4" aria-hidden />
        </Link>
      </div>
      </div>
    </aside>
  )
}

export function BasketCard({ className }: { className?: string }) {
  const { selected, toggle } = useServiceSelection()
  const n = selected.length

  return (
    <aside id="basket-card" aria-labelledby="basket-card-title" className={cn(wrap, className)}>
      <Vine side="right" />
      <div className={card}>
      <div className="h-1.5 w-full brand-swoosh" aria-hidden />
      {/* re-keyed on each change so the card gives a little bump */}
      <div key={n} className={cn("p-5 sm:p-6", n > 0 && "sign-bump")}>
        <div className="flex items-center justify-between gap-3">
          <h2 id="basket-card-title" className="flex items-center gap-2 text-lg font-semibold text-foreground">
            <span className="flex size-9 items-center justify-center rounded-xl bg-brand-green/12 text-brand-green-ink">
              <ShoppingBasket className="size-5" aria-hidden />
            </span>
            {landing.basketTitle}
          </h2>
          <span
            className={cn(
              "inline-flex min-w-7 items-center justify-center rounded-full px-2 py-0.5 text-sm font-semibold",
              n > 0 ? "animate-badge-pop bg-brand-green-ink text-white" : "bg-muted text-muted-foreground"
            )}
            aria-label={`${n} ${n === 1 ? "service" : "services"} picked`}
          >
            {n}
          </span>
        </div>

        <div aria-live="polite">
          {n === 0 ? (
            <div className="mt-4 flex items-center gap-3 rounded-2xl border border-dashed border-brand-green/40 bg-brand-green/[0.04] p-3.5">
              <span className="flex shrink-0 -space-x-2" aria-hidden>
                {FRUIT_COLOURS.map((c) => (
                  <MiniFruit key={c} colour={c} className="h-7 w-6 drop-shadow-[0_1px_0_#fff]" />
                ))}
              </span>
              <p className="text-sm leading-snug text-muted-foreground">{landing.basketEmpty}</p>
            </div>
          ) : (
            <ul className="mt-4 flex flex-wrap gap-2" aria-label="Services in your quote">
              {selected.map((title) => (
                <li key={title}>
                  <span className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-border bg-background py-1 pl-2 pr-1 text-sm font-medium text-foreground">
                    <MiniFruit colour={fruitColour(title)} className="h-4 w-3.5" />
                    {title}
                    <button
                      type="button"
                      onClick={() => toggle(title)}
                      className="inline-flex size-7 items-center justify-center rounded-full text-muted-foreground hover:bg-accent hover:text-foreground"
                      aria-label={`Remove ${title}`}
                    >
                      <X className="size-3.5" />
                    </button>
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <Link
          to={{ pathname: "/", hash: "#contact" }}
          className="mt-5 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-primary px-5 text-base font-semibold text-primary-foreground shadow-md shadow-brand-green-ink/20 transition-colors hover:bg-[#276a1d]"
        >
          {landing.enquireCta}
          {n > 0 && <span className="rounded-full bg-white/20 px-2 text-sm">{n}</span>}
          <ArrowRight className="size-4" aria-hidden />
        </Link>
        <a
          href={company.phoneHref}
          className="mt-3 flex items-center justify-center gap-2 text-sm text-muted-foreground hover:text-brand-green-ink"
        >
          <Phone className="size-3.5" aria-hidden />
          or call <span className="font-semibold text-foreground">{company.phone}</span>
        </a>
      </div>
      </div>
    </aside>
  )
}

/**
 * Phones / tablets: once a fruit is picked, a floating bar keeps the quote
 * one tap away (the basket card is below the fold there). Hidden while the
 * basket card or the contact form is on screen, and on wide layouts.
 */
export function PicksBar() {
  const { selected } = useServiceSelection()
  const [covered, setCovered] = useState(false)
  const n = selected.length

  useEffect(() => {
    // observe the card itself: its inner content is re-keyed on every pick
    const targets = [document.getElementById("basket-card"), document.getElementById("contact")].filter(
      (el): el is HTMLElement => !!el
    )
    if (!targets.length || !("IntersectionObserver" in window)) return
    const visible = new Set<Element>()
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting) visible.add(e.target)
        else visible.delete(e.target)
      }
      setCovered(visible.size > 0)
    })
    targets.forEach((t) => io.observe(t))
    return () => io.disconnect()
  }, [])

  const show = n > 0 && !covered
  return (
    <div
      className={cn(
        "fixed bottom-5 left-4 right-24 z-40 transition-[opacity,transform] duration-300 motion-reduce:transition-none sm:right-auto sm:w-80 xl:hidden",
        show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
      )}
      aria-hidden={!show}
      inert={!show}
    >
      <Link
        to={{ pathname: "/", hash: "#contact" }}
        className="flex h-12 items-center gap-2 rounded-full bg-brand-green-ink pl-2 pr-4 text-sm font-semibold text-white shadow-lg shadow-black/20"
      >
        <span className="flex size-8 items-center justify-center rounded-full bg-white/20">
          <ShoppingBasket className="size-4" aria-hidden />
        </span>
        <span className="flex-1 truncate">
          {n} picked <span className="font-normal opacity-90 max-[359px]:hidden">· Get my quote</span>
        </span>
        <ArrowRight className="size-4 shrink-0" aria-hidden />
      </Link>
    </div>
  )
}
