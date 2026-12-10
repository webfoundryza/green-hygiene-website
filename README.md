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

Product photos come from Nuwkem (the TICRA™ supplier), used with their permission as reported by the site owner on 2026-12-01. Keep the written confirmation on file.

- 151 photos live under `public/products/<group>/` as WebP files, fetched by `scripts/fetch-nuwkem-images.mjs` (run it with `NODE_USE_ENV_PROXY=1` behind a proxy). `content/image-manifest.json` records each file's source URL and licence note.
- Two catalogue links are broken on Nuwkem's own site (404): the Ember Bronze slimline autocut paper towel dispenser and the air freshener anti-theft bracket. Those two show the branded placeholder until a photo is added in the CMS.
- Only site-local images are ever rendered. `vite.config.ts` also blanks any remaining remote `image` values at build time, so the site never hotlinks.

## Refills, batteries and product pages

- `content/compatibility.json` (CMS: Catalogue → "Refills & batteries per dispenser") lists the refills and batteries for each dispenser model. They are taken from the catalogue's own "Fits …" and battery descriptions.
- Each dispenser has its own page at `/shop/<model>` with a photo gallery, finishes, price, and the matching refills, batteries and care products. Refill cards link back to the dispensers they fit.

## Search (SEO)

Page titles, descriptions, share previews and structured data (the business's
address, phone and hours, plus each product's price) all come from
`src/seo/meta.ts`, built from the same content the CMS edits.

- `npm run build` writes a real HTML file for every page (`dist/shop/<model>/index.html`
  and so on), a `404.html` and `sitemap.xml`. Search engines and WhatsApp/Facebook
  link previews read each page's own details without running JavaScript.
- Canonical links and the sitemap point at `SITE_URL` in `src/seo/meta.ts`
  (`https://greenhygiene.co.za`). Change it there if the live domain differs.
- The GitHub Pages preview builds with `VITE_SEO_NOINDEX=1`, so every preview page
  is marked "noindex" and never competes with the live site in Google.
- Adding a new page? Add its route in `src/App.tsx` **and** an entry in
  `staticPages` in `src/seo/meta.ts`, or it will be served as "page not found".
- After launch: add the site to Google Search Console, submit
  `https://greenhygiene.co.za/sitemap.xml`, and set up a Google Business Profile
  with the same name, address and phone number.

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
