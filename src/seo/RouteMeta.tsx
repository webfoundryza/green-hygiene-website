import { useEffect } from "react"
import { useLocation } from "react-router-dom"
import { headHtml, metaFor } from "./meta"

// The private GitHub Pages preview is built with VITE_SEO_NOINDEX=1 so it
// stays out of search results.
const forceNoindex = import.meta.env.VITE_SEO_NOINDEX === "1"

const MANAGED = [
  "title",
  'meta[name="description"]',
  'meta[name="robots"]',
  'link[rel="canonical"]',
  'meta[property^="og:"]',
  'meta[name^="twitter:"]',
  "script[data-seo]",
].join(",")

/**
 * Keeps <head> in step with the current page on client-side navigation.
 * The first load already has the right tags (written at build time); this
 * swaps them when the visitor moves to another page.
 */
export function RouteMeta() {
  const { pathname } = useLocation()

  useEffect(() => {
    const meta = metaFor(pathname)
    const next = headHtml(meta, { noindex: forceNoindex })
    const head = document.head
    head.querySelectorAll(MANAGED).forEach((el) => el.remove())
    const tpl = document.createElement("template")
    tpl.innerHTML = next
    // Scripts parsed via innerHTML don't run, which is what we want: JSON-LD
    // is data for crawlers, not code.
    head.append(...Array.from(tpl.content.childNodes).filter((n) => n.nodeType === Node.ELEMENT_NODE))
  }, [pathname])

  return null
}
