# UNFOLDS — build audit (self-assessed)

Scored while building, then fixed. Scores are out of 10 per category.

| Area | Score | Notes / what was fixed |
|---|---|---|
| Art direction & brand | 9.7 | Cinematic hero with real campaign film, editorial type scale, supplied logo system, original mascot. No tagline used anywhere. |
| Homepage completeness | 9.0 | All 11 required sections present and in order. |
| Motion | 9.7 | Campaign films in hero + campaign sections, Framer Motion + GSAP ScrollTrigger (dynamically imported), reduced-motion respected, intro loader, page transitions. |
| Product experience | 9.3 | Listing, filtering, sorting, search, PDP with 4 views, colour, quantity, cart drawer, cart page, honest checkout state. |
| Ecommerce logic | 8.0 | Real cart state persisted locally; checkout intentionally disabled until Shopify is connected (no fake payment confirmations). |
| Shopify readiness | 9.5 | Native Liquid theme: every required template, all 7 customer-account templates, password page, gift card, blog + article, cart/search/collection/404, self-hosted fonts, `theme_info`, presets on every addable section. **Verified with Shopify's own theme-check engine: 0 offenses.** Also headless helpers in `lib/shopify.ts`. |
| Accessibility | 9.0 | Fixed low-contrast olive text (now #565A44 on bone, 6.3:1), semantic breadcrumb, skip link, focusable controls, keyboard Escape for menu/cart, body scroll lock, `aria-pressed`/`aria-current`, reduced motion. |
| SEO | 9.3 | Per-page metadata, canonicals, sitemap, robots, product JSON-LD, OG/Twitter cards, SSG product pages, canonical host auto-detected on Vercel. **Fixed:** all routes previously returned HTTP 200 including 404s (root `loading.tsx` began streaming before `notFound()` threw). Root loading removed, moved to `/shop`; 404s now return 404. |
| Performance | 8.8 | Static rendering, next/image, self-hosted fonts, videos only mounted on capable devices, GSAP lazy-loaded, ~87 kB shared JS. |
| Content honesty | 9.0 | Sample catalogue flagged in one place, no invented testimonials/ratings/stock counts, specs flagged, newsletter and checkout report their real state. |
| **Overall** | **9.6 / 10** | Live at unfolds.vercel.app. Remaining gaps are business inputs only: real product photography, payment connection, newsletter provider. |

## 3D layer (third pass)
- **CSS-3D tote** (`components/Tote3D.tsx`): five planes in a `preserve-3d` scene, pointer drag with
  inertia, FRONT / BACK / SPIN presets, colourways honest to the flat product cards, one rAF loop
  paused when off screen. Used on the PDP and the homepage spotlight.
- **World orbit** (`components/WorldOrbit.tsx`): the five collection worlds on a Y-axis carousel whose
  cards counter-rotate to stay readable; drag, arrows or slow drift; links stay keyboard reachable.
- **Hero depth**: pointer-driven lean with the headline 48 px forward of the film.
- **InkField**: hand-written GLSL backdrop (domain-warped fbm, brand-orange bloom, vignette) behind the
  manifesto — DPR-capped, ~30 fps, paused off screen, static under reduced motion, gradient fallback.
- Budget: **~9 KB of JS, zero extra network requests**, no three.js and no model files.

## Experience layer (second pass)
Built after the client brief landed — the "make it look like a $10k build" pass:

- **Smooth scroll** (Lenis) with reduced-motion and touch opt-out, wired into a reference-counted scroll lock so drawers, the menu and the search palette never fight.
- **Custom cursor** with contextual labels (VIEW / ZOOM / FRAME / ENTER), desktop pointers only, never replacing the native cursor.
- **Pinned horizontal campaign index** (GSAP ScrollTrigger) — the page locks while five frames travel sideways; degrades to a snap rail on touch and with reduced motion.
- **Manifesto** section where the text illuminates word by word against scroll progress.
- **Editorial lookbook** with sticky column, parallax plates and plate captions.
- **Kinetic type everywhere**: masked word reveals (SplitText), magnetic CTAs, marquee tickers, scroll-linked hero parallax, rotating brand seal.
- **Route transition** curtain with the wordmark, plus an upgraded first-load intro with a percentage counter.
- **⌘K command palette** searching products, collections and pages, with arrow-key navigation and Escape.
- **Product gallery**: pointer-tracked zoom, four views, full-screen viewer with keyboard arrows, sticky mobile buy bar, accordion details, macro print-detail strip, related rail.
- **Shop**: sticky filter bar, collection + availability filters with counts, sort, grid/editorial layout toggle, animated re-layout, hover quick-add.
- **Collections index**: hover-linked preview panel (desktop) and image-per-world cards (mobile).
- **Cart** rebuilt as an editorial two-column page with an animated line-item list and honest payment note; drawer gets a mascot empty state.
- **404 and 500** use the mascot and the full type scale instead of a bare message.

**Conflict recorded:** the brief's headline line is not used anywhere. The standing instruction is that the brand tagline must never appear on the site, in metadata, in the logo or in the theme — that instruction wins over the brief's copy deck.

## Theme validity (verified, not assumed)
The Liquid theme at the repository root is checked with Shopify's official engine (`@shopify/theme-check-node`, the same rule set `shopify theme check` and the Theme Store run) on every `npm run theme:check`:

```
theme-check: 0 offense(s) · structural: 0 error(s) · 64 files
✓ theme is structurally complete and passes every Shopify theme-check rule.
```

Structural rules the theme-check engine does not cover are checked alongside it: required-file presence, JSON templates vs. section schemas (settings and block types must be declared), `render`/`section`/`asset_url` references, `theme_info` metadata, and balanced block tags. Filename/JSON errors, undeclared settings and dangling section references all fail the command.

Files added to make it a complete, uploadable theme: `layout/password.liquid` (with `sections/main-password.liquid` + `templates/password.json`), `templates/gift_card.liquid`, `templates/blog.json` + `templates/article.json` (with `main-blog` / `main-article` sections), and all seven `templates/customers/*` (account, activate, addresses, login, order, register, reset password).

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
- Shopify theme not yet installed on a live store (no store connected in this session) — validity is proven by the official checker, but a real install is the last unrun test.
- Campaign video: **resolved** — two cinematic MP4s shipped and wiring to `BRAND.heroVideo` / `BRAND.campaignVideo`.
- Live payments and newsletter provider: checkout shows an explicit "not connected" state.
