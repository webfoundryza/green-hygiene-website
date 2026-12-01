# Green Hygiene website

React 19 + TypeScript + Vite + Tailwind CSS v4. Content lives in `content/*.json` and is editable through Decap CMS at `/admin`.

```bash
npm ci
npm run dev       # http://localhost:5173
npm run build     # type-check + production build to dist/
npm run lint
```

## Content

| File | What it holds | CMS section |
| --- | --- | --- |
| `content/site.json` | Company details, hero, services, illustrative refill card, refill planner copy, values, stats, team, clients, trust points | Site Content → Company & Pages |
| `content/products.json` | Dispensers (one row per finish) | Catalogue → Dispensers |
| `content/refills.json` | Refills & consumables | Catalogue → Refills & Consumables |

Prices are in rand **including VAT**. The site never changes them; the refill planner backs VAT out (15%) to give an estimate that excludes VAT and delivery.

## Product photos

Most catalogue rows still record a supplier image URL on nuwkem.co.za. **Those photos belong to Nuwkem and must not be hotlinked or copied until the client confirms the rights in writing.**

- Only site-local images (paths starting with `/`, e.g. `/products/soap-1100/pure-white.jpg` or CMS uploads under `/uploads/`) are rendered. Everything else shows the branded placeholder tile (`src/components/ProductImage.tsx`).
- `vite.config.ts` also blanks remote `image` values at build time, so no supplier URL ships in the bundle.
- After written sign-off, run `scripts/fetch-nuwkem-images.mjs` (see the header comment in that file). `--dry-run` previews without making any network requests.

## Hosting

- **GitHub Pages** (`.github/workflows/deploy-pages.yml`): every push to `main` builds and publishes to `https://webfoundryza.github.io/green-hygiene-website/`. One-time setup: Settings → Pages → Source: **GitHub Actions**. The build sets `BASE_PATH=/green-hygiene-website/` because Pages serves the site from a sub-folder, and copies `index.html` to `404.html` so deep links work. Pages is static hosting only, so the request form (a Netlify Function) and the CMS (Netlify Identity) don't work there: the form shows its error state with the email and phone fallback.
- **Netlify** (the intended production host): builds at the domain root (`BASE_PATH` unset). This enables the form function, Netlify Forms and the CMS.

## Forms (Netlify)

The "Request a service" form posts JSON to `/api/service-request`. That is the Netlify Function in `netlify/functions/service-request.mts`, which:

1. validates server-side with the same rules as the browser (`src/lib/serviceRequest.ts`), and
2. forwards valid requests to Netlify Forms (form name `service-request`, declared as a hidden form in `index.html`).

The success message only appears after both steps succeed. To finish the setup in Netlify: enable form detection (Forms → Enable), then add an email notification under Site settings → Forms → Form notifications, pointing at the inbox the client chooses.

`/api/*` only exists on Netlify (or under `netlify dev`). Under plain `npm run dev`, the form shows its error state, which is expected.

## Checkout

Online checkout is not connected. The cart drawer shows a disabled "Checkout — coming soon" button and an "Email this order for a quote" fallback until a payment provider (card + Instant EFT) is chosen.

## Motion & accessibility

All motion respects `prefers-reduced-motion`: the CSS animations are switched off in `src/index.css`, and the JS-driven ones (parallax, rotating word, count-up, reveal) check `useReducedMotion()` from `src/lib/motion.ts`. The marquee and the foam card each have a pause button. The rotating word runs once and stops in under five seconds.

## Reference

`docs/` holds review-only material (for example the approved mock-up). It is not part of the build.
