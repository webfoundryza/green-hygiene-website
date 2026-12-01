import { useEffect, useState } from "react"
import { Link, NavLink } from "react-router-dom"
import { Heart, Menu, ShoppingBag, X } from "lucide-react"
import { nav, type NavItem } from "@/data/site"
import { categories } from "@/data/products"
import { useCart } from "@/lib/cart"
import { useWishlist } from "@/lib/wishlist"
import { asset } from "@/lib/asset"

function toTarget(item: NavItem) {
  return item.hash ? { pathname: item.to, hash: item.hash } : item.to
}

function WishlistButton() {
  const { count } = useWishlist()
  return (
    <Link
      to="/wishlist"
      className="relative hidden size-11 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:border-brand-green/50 hover:text-brand-raspberry min-[360px]:inline-flex"
      aria-label={`Wishlist (${count} saved)`}
    >
      <Heart className="size-5.5" />
      {count > 0 && (
        <span
          key={count}
          className="animate-badge-pop absolute -right-1 -top-1 inline-flex min-w-5 items-center justify-center rounded-full bg-brand-raspberry px-1 text-xs font-semibold text-white"
        >
          {count}
        </span>
      )}
    </Link>
  )
}

function CartButton() {
  const { count, setOpen } = useCart()
  return (
    <button
      type="button"
      onClick={() => setOpen(true)}
      aria-haspopup="dialog"
      className="relative inline-flex size-11 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:border-brand-green/50 hover:text-brand-green-ink"
      aria-label={`Open cart (${count} items)`}
    >
      <ShoppingBag className="size-5.5" />
      {count > 0 && (
        <span
          key={count}
          className="animate-badge-pop absolute -right-1 -top-1 inline-flex min-w-5 items-center justify-center rounded-full bg-brand-green px-1 text-xs font-semibold text-white"
        >
          {count}
        </span>
      )}
    </button>
  )
}

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false)
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [])

  const close = () => setMenuOpen(false)

  return (
    <header
      className={`sticky top-0 z-50 transition-all ${
        scrolled || menuOpen
          ? "border-b border-border bg-background/85 backdrop-blur-md"
          : "bg-transparent"
      }`}
    >
      <div className="flex h-20 w-full items-center justify-between gap-3 px-4 py-3 sm:px-8 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:px-10">
        <Link to="/" className="flex shrink-0 items-center justify-self-start" aria-label="Green Hygiene — home">
          <img
            src={asset("/brand/logo.png")}
            alt="Green Hygiene"
            width={446}
            height={80}
            className="h-8 w-auto max-w-none min-[400px]:h-10 sm:h-14"
          />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-9 justify-self-center lg:flex lg:gap-12">
          {nav.map((item) => (
            <NavLink
              key={item.label}
              to={toTarget(item)}
              className={({ isActive }) =>
                `relative text-lg font-medium transition-colors hover:text-brand-green-ink ${
                  isActive ? "text-brand-green-ink" : "text-foreground/85"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {item.label}
                  {isActive && (
                    <svg viewBox="0 0 40 10" className="absolute -bottom-2.5 left-1/2 h-2.5 w-10 -translate-x-1/2" aria-hidden>
                      <path d="M2 6 C 12 2, 26 2, 38 6" fill="none" stroke="#4faf3e" strokeWidth="2" strokeLinecap="round" />
                      <path d="M20 4 C 23 0, 27 0, 29 1 C 27 4, 23 5, 20 4 Z" fill="#8dc63f" />
                    </svg>
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2 justify-self-end sm:gap-3">
          <WishlistButton />
          <CartButton />
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-controls="site-menu"
            className="inline-flex size-11 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:border-brand-green/50 hover:text-brand-green-ink"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
      </div>

      {/* dropdown menu */}
      {menuOpen && (
        <>
          <button
            className="fixed inset-0 -z-10 cursor-default"
            aria-hidden
            tabIndex={-1}
            onClick={close}
          />
          <div id="site-menu" className="border-t border-border bg-background/95 backdrop-blur-md">
            <div className="w-full px-5 py-6 sm:px-8 lg:px-10">
              {/* main nav — shown wherever the inline bar nav is hidden (< lg) */}
              <div className="lg:hidden">
                <p className="px-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Menu
                </p>
                <div className="mt-2 flex flex-col">
                  {nav.map((item) => (
                    <Link
                      key={item.label}
                      to={toTarget(item)}
                      onClick={close}
                      className="rounded-lg px-3 py-2.5 text-sm font-medium text-foreground hover:bg-accent"
                    >
                      {item.label}
                    </Link>
                  ))}
                  <Link
                    to="/wishlist"
                    onClick={close}
                    className="rounded-lg px-3 py-2.5 text-sm font-medium text-foreground hover:bg-accent"
                  >
                    Wishlist
                  </Link>
                </div>
              </div>

              {/* shop by category */}
              <p className="mt-6 px-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground lg:mt-0">
                Shop by category
              </p>
              <div className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                <Link
                  to="/shop"
                  onClick={close}
                  className="flex items-center gap-3 rounded-xl border border-border px-4 py-3 text-sm font-medium text-foreground transition-colors hover:border-brand-green/50 hover:bg-accent"
                >
                  <span className="flex size-9 items-center justify-center rounded-lg bg-brand-green/10 text-brand-green-ink">
                    <ShoppingBag className="size-4" />
                  </span>
                  All products
                </Link>
                {categories.map((c) => (
                  <Link
                    key={c.id}
                    to={{ pathname: "/shop", search: `?category=${c.id}` }}
                    onClick={close}
                    className="flex items-center gap-3 rounded-xl border border-border px-4 py-3 text-sm font-medium text-foreground transition-colors hover:border-brand-green/50 hover:bg-accent"
                  >
                    <span className="flex size-9 items-center justify-center rounded-lg bg-brand-green/10 text-brand-green-ink">
                      <c.icon className="size-4" />
                    </span>
                    {c.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </>
      )}
    </header>
  )
}
