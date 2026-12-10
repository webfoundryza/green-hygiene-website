import { Link } from "react-router-dom"
import { PageHero } from "@/components/PageParts"

const links = [
  { to: "/shop", label: "Shop dispensers" },
  { to: "/refills", label: "Refills" },
  { to: "/services", label: "Services" },
  { to: "/contact", label: "Contact us" },
]

/** Shown for any URL that isn't a real page. */
export function NotFoundPage() {
  return (
    <div className="pb-24">
      <PageHero
        id="notfound-heading"
        eyebrow="Page not found"
        title="This branch is bare"
        intro="We couldn't find that page. It may have moved, or the link may be mistyped. Try one of these instead."
      >
        <ul className="mt-8 flex flex-wrap justify-center gap-3">
          <li>
            <Link
              to="/"
              className="inline-flex h-11 items-center rounded-full bg-primary px-5 font-semibold text-primary-foreground transition-colors hover:bg-[#276a1d]"
            >
              Back to home
            </Link>
          </li>
          {links.map((l) => (
            <li key={l.to}>
              <Link
                to={l.to}
                className="inline-flex h-11 items-center rounded-full border border-border bg-white px-5 font-semibold text-foreground transition-colors hover:border-brand-green hover:text-brand-green-ink"
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </PageHero>
    </div>
  )
}
