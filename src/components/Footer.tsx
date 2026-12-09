import { Link } from "react-router-dom"
import { Clock, Mail, MapPin, Phone } from "lucide-react"
import { company, nav, whatsappHref } from "@/data/site"
import { activeCategories } from "@/data/products"
import { asset } from "@/lib/asset"

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M24 12.07C24 5.4 18.63 0 12 0S0 5.4 0 12.07c0 6.02 4.39 11.01 10.13 11.93v-8.44H7.08v-3.49h3.05V9.41c0-3.02 1.79-4.69 4.53-4.69 1.31 0 2.68.24 2.68.24v2.97h-1.51c-1.49 0-1.96.93-1.96 1.89v2.25h3.33l-.53 3.49h-2.8V24C19.61 23.08 24 18.09 24 12.07Z" />
    </svg>
  )
}

const linkCls = "text-sm text-forest-muted underline-offset-4 hover:text-white hover:underline"

export function Footer() {
  return (
    <footer className="relative bg-forest text-white">
      {/* the ground the page ends on: a grassy hill rising out of the footer */}
      <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 -top-[59px] h-[60px] w-full sm:-top-[89px] sm:h-[90px]" aria-hidden>
        <path d="M0 70 C 260 20, 520 40, 760 60 S 1200 20, 1440 50 L1440 120 L0 120 Z" fill="#2f7a23" opacity="0.55" />
        <path d="M0 95 C 300 60, 620 80, 900 78 S 1260 62, 1440 80 L1440 120 L0 120 Z" fill="#0f2a17" />
        {[90, 210, 380, 560, 700, 980, 1130, 1300].map((x, i) => (
          <path key={x} d={`M${x} ${92 - (i % 2) * 6} q 3 -12 1 -20 q 6 9 4 20 Z M${x + 10} ${94 - (i % 2) * 6} q -2 -10 -7 -16 q 10 5 10 16 Z`} fill="#4faf3e" />
        ))}
      </svg>
      <div className="mx-auto max-w-[1440px] px-4 py-14 sm:px-8">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-[1.3fr_1fr_1fr_1.3fr]">
          <div className="col-span-2 lg:col-span-1">
            <Link to="/" aria-label="Green Hygiene — home" className="inline-block">
              <span className="inline-flex rounded-2xl bg-white px-3 py-2">
                <img src={asset("/brand/logo.png")} alt="Green Hygiene" width={446} height={80} loading="lazy" className="h-8 w-auto" />
              </span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-forest-muted">
              {company.descriptor} {company.punch}.
            </p>
            <p className="mt-3 text-sm font-semibold text-brand-lime">“{company.tagline}”</p>
            <div className="mt-5 flex gap-2">
              {company.facebook && (
                <a
                  href={company.facebook}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex size-10 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:border-brand-lime hover:text-brand-lime"
                  aria-label="Green Hygiene on Facebook (opens in a new tab)"
                >
                  <FacebookIcon className="size-4" />
                </a>
              )}
              <a
                href={whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-10 items-center rounded-full border border-white/20 px-4 text-sm font-medium text-white transition-colors hover:border-brand-lime hover:text-brand-lime"
                aria-label="Chat with Green Hygiene on WhatsApp (opens in a new tab)"
              >
                WhatsApp
              </a>
            </div>
          </div>

          <nav aria-label="Footer">
            <h2 className="text-sm font-semibold text-white">Explore</h2>
            <ul className="mt-4 space-y-2.5">
              {nav.map((item) => (
                <li key={item.label}>
                  <Link to={item.hash ? { pathname: item.to, hash: item.hash } : item.to} className={linkCls}>
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/wishlist" className={linkCls}>
                  Wishlist
                </Link>
              </li>
            </ul>
          </nav>

          <nav aria-label="Shop categories">
            <h2 className="text-sm font-semibold text-white">Shop</h2>
            <ul className="mt-4 space-y-2.5">
              {activeCategories.slice(0, 6).map((c) => (
                <li key={c.id}>
                  <Link to={{ pathname: "/shop", search: `?category=${c.id}` }} className={linkCls}>
                    {c.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/refills" className={linkCls}>
                  Refills &amp; consumables
                </Link>
              </li>
            </ul>
          </nav>

          <div className="col-span-2 lg:col-span-1">
            <h2 className="text-sm font-semibold text-white">Get in touch</h2>
            <ul className="mt-4 space-y-3 text-sm text-forest-muted">
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 size-4 shrink-0 text-brand-lime" aria-hidden />
                <a href={company.phoneHref} className={linkCls}>
                  {company.phone}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 size-4 shrink-0 text-brand-lime" aria-hidden />
                <a href={`mailto:${company.email}`} className={linkCls}>
                  {company.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 size-4 shrink-0 text-brand-lime" aria-hidden />
                <address className="not-italic">{company.address}</address>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="mt-0.5 size-4 shrink-0 text-brand-lime" aria-hidden />
                <span>{company.hours}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-center sm:flex-row sm:text-left">
          <p className="text-xs text-forest-muted">
            © {new Date().getFullYear()} {company.name}. All rights reserved.
          </p>
          <p className="text-xs text-forest-muted">Prices in South African rand (ZAR), including VAT. Online checkout coming soon.</p>
        </div>
      </div>
    </footer>
  )
}
