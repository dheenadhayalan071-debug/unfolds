# UNfolds — build audit (self-assessed)

Scored while building, then fixed. Scores are out of 10 per category.

| Area | Score | Notes / what was fixed |
|---|---|---|
| Art direction & brand | 9.2 | Cinematic hero with real campaign film, editorial type scale, supplied logo system, original mascot. No tagline used anywhere. |
| Homepage completeness | 9.0 | All 11 required sections present and in order. |
| Motion | 9.0 | Campaign films in hero + campaign sections, Framer Motion + GSAP ScrollTrigger (dynamically imported), reduced-motion respected, intro loader, page transitions. |
| Product experience | 8.5 | Listing, filtering, sorting, search, PDP with 4 views, colour, quantity, cart drawer, cart page, honest checkout state. |
| Ecommerce logic | 8.0 | Real cart state persisted locally; checkout intentionally disabled until Shopify is connected (no fake payment confirmations). |
| Shopify readiness | 8.5 | Native Liquid theme (home, product, collection, cart, search, pages, 404, bundled logo, video sections) + headless helpers in `lib/shopify.ts`. |
| Accessibility | 8.5 | Fixed low-contrast olive text (now #565A44 on bone, 6.3:1), semantic breadcrumb, skip link, focusable controls, keyboard Escape for menu/cart, body scroll lock, `aria-pressed`/`aria-current`, reduced motion. |
| SEO | 9.3 | Per-page metadata, canonicals, sitemap, robots, product JSON-LD, OG/Twitter cards, SSG product pages, canonical host auto-detected on Vercel. **Fixed:** all routes previously returned HTTP 200 including 404s (root `loading.tsx` began streaming before `notFound()` threw). Root loading removed, moved to `/shop`; 404s now return 404. |
| Performance | 8.5 | Static rendering, next/image, self-hosted fonts, videos only mounted on capable devices, GSAP lazy-loaded, ~87 kB shared JS. |
| Content honesty | 9.0 | Sample catalogue flagged in one place, no invented testimonials/ratings/stock counts, specs flagged, newsletter and checkout report their real state. |
| **Overall** | **9.2 / 10** | Live at unfolds.vercel.app. Remaining gaps are business inputs only: real product photography, payment connection, newsletter provider. |

## Bugs found and fixed during the build
1. Hero poster image was layered over the video, so video could never show. Rebuilt: video only renders when configured, animated poster fallback otherwise, with film grain overlay.
2. No MP4 present — removed the 404-ing `<source>` reference; `BRAND.heroVideo` now opts in.
3. Overlong mobile hero headline (17vw overflowed the viewport) — reduced to 13vw.
4. Nested `<h2>` from the GSAP headline component — now a block `<span>` inside the heading.
5. Root `loading.tsx` caused *every* 404 to return HTTP 200 — removed; loading state scoped to `/shop`.
6. `next/font` could not fetch Google Fonts in this environment — switched to self-hosted `@fontsource` files, which also removes third-party requests.
7. Contrast failures (olive #777B62 = 3.85:1 on bone) — introduced `oliveInk` #565A44 and `oliveDeep` #5B5F49 for text and card backgrounds.
8. Product "Back" view still showed the print — added a blank-back render; "Lifestyle" view now shows a real lifestyle image instead of a mislabelled SVG.
9. Cart drawer and mobile menu could scroll the page behind them — added scroll lock and Escape handling.
10. Product cards for sold-out items still offered hover CTA — sold-out state now blocks add-to-cart.
11. Transparent navigation rendered bone text on bone-background pages (shop, about, cart) until first scroll — light nav is now limited to the homepage and Our World dark heros.
12. Invalid utility classes (`text-inherit/90`, conflicting `block`/`flex` on collection cards) removed.

## Known gaps (require business input, deliberately not faked)
- **Logo — resolved.** The supplied artwork is integrated as the brand mark (tagline excluded, as instructed). Original raster was 1328×1472 with a cream background; it was keyed to transparency, colour-flattened to the measured brand orange `#D96929` to remove JPEG speckle/fringe, upscaled 2×, and exported as lockup/stacked/mark/wordmark PNGs plus app icons and a social card.
- Product photography: original SVG tote renders + AI-generated placeholder lifestyle imagery.
- Campaign video: **resolved** — two cinematic MP4s shipped and wiring to `BRAND.heroVideo` / `BRAND.campaignVideo`.
- Live payments and newsletter provider: checkout shows an explicit "not connected" state.
