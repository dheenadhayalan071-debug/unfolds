# UNFOLDS — printed tote bags, original artwork

**Live:** https://unfolds.vercel.app · **Shopify theme:** repo root (`THEME.md`) · **Audit:** `AUDIT.md`

Cinematic fashion ecommerce for **printed tote bags only**. Original artwork, original mascot, no embroidery, no apparel, no tagline anywhere.

## Launch status
- Campaign films encoded and shipped (see below).
- No tagline appears anywhere on the site, in metadata, in the logo or in the Shopify theme.
- Newsletter posts to `/api/newsletter`; add `NEWSLETTER_WEBHOOK_URL` to go live.
- Checkout stays explicitly disconnected until Shopify payments are wired.

## Run locally
```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
```

## Stack
Next.js 14 (App Router) · TypeScript · Tailwind CSS · Framer Motion · GSAP-ready · Lucide icons.

## What's inside
- **Homepage** — 11 sections: cinematic hero (video + poster fallback), brand statement, first drop, character universe, collections, campaign film, print studio, spotlight, brand story, newsletter, footer.
- **Shop** — listing with collection filter + sorting, search, product pages (4 views, colour, qty, add to bag), cart drawer + cart page, checkout page.
- **Collections** — 5 concepts; empty ones honestly say “still in the studio”.
- **Character system** — original mascot “The Unexpected” (name configurable in `lib/brand.ts`), SVG expressions + tote prints.
- **Product visuals** — original SVG tote renderer (`components/ToteVisual.tsx`). Swap in real photos under `public/images/` when shoots exist.
- **Shopify** — headless-ready (`lib/shopify.ts`) + a complete native Liquid theme at the **repository root** (Shopify's GitHub integration requires it there), validated with Shopify's own theme-check engine (`npm run theme:check` → 0 offenses).

## Demo data honesty
All 13 products are **sample data** from `lib/products.ts` — one or more per collection, each with its own original vector print, disclosed once in the catalogue note (“Sample catalogue — connect live inventory in Shopify…”) rather than stamped across every card. No fake testimonials, ratings, stock counts or payment confirmations. Checkout shows an explicit “payment not connected” state until Shopify credentials are set.

## Environment
Deployed on Vercel (project `unfolds`). Copy `.env.example` to `.env.local` for local work:
- `NEXT_PUBLIC_SITE_URL` — canonical URL used by sitemap/OG.
- `NEWSLETTER_WEBHOOK_URL` — any endpoint accepting `{"email": "..."}`. Without it, `/api/newsletter` returns an honest “not connected” message instead of pretending.
- Shopify Storefront keys (optional, headless only).

## Connect Shopify (headless)
Set the Storefront keys above, then map Storefront API products into the `Product` shape in `lib/products.ts`. Cart/checkout helpers are in `lib/shopify.ts`.

## Assets to replace
- `public/images/` — `hero-poster.jpg`, `hero-02.jpg`, `campaign-02.jpg`, `studio-02.jpg`, `tote-flatlay.jpg`, `character-art.jpg` — original AI-generated placeholders, deliberately text-free so no fake brand lettering appears on the totes.
- **Logo (done):** the supplied UNFOLDS artwork is now live. The tagline “CARRY UR STYLE” was removed at the brand’s request; the sun mark + wordmark were background-keyed, colour-flattened, upscaled and exported to `public/brand/`:
  - `unfolds-lockup.png` — horizontal header lockup
  - `unfolds-logo.png` — stacked logo (footer, intro loader)
  - `unfolds-mark.png` — sun mark
  - `unfolds-wordmark.png` — wordmark only
  - `og-image.jpg` — social share card
  - Note: no tagline appears in any asset, page or theme.
  App icons are generated from the mark (`app/icon.png`, `app/apple-icon.png`), and the Shopify theme bundles `brand-lockup.png` / `brand-logo.png`.
- **Campaign film (done):** `public/videos/hero.mp4` (1600×900, 17.6 s, 2.3 MB) and `public/videos/campaign.mp4` (1280×720, 15.9 s, 1.7 MB) ship with the build — H.264, silent, `+faststart`, poster fallbacks, and mobile/data-saver gating so nothing stalls on a slow connection.
- **Product photography:** products render as original SVG totes (`components/ToteVisual.tsx`) so every card is unique and on-brand; replace with real shots under `/public/images/products/` when the shoot is ready.

## 3D & immersion
- A draggable CSS-3D tote (front, back, gussets, handles) on the product page and homepage spotlight.
- A 3D carousel of the five collection worlds — drag, arrows, or let it drift.
- Pointer-depth hero: the composition leans toward the cursor, the headline sits forward of the film.
- Hand-written WebGL ink shader behind the manifesto, with a CSS gradient fallback.
- See `BLUEPRINT-3D.md` for the system, geometry, performance budget and roadmap.

## Experience layer
- Lenis smooth scroll, custom cursor with contextual labels, magnetic buttons, marquees.
- GSAP-pinned horizontal campaign index; Framer Motion masked type reveals and parallax.
- ⌘K command palette (products, collections, pages) with full keyboard control.
- Product gallery with pointer zoom, full-screen viewer and a sticky mobile buy bar.
- Sticky shop filtering with availability + collection counts, sort and layout toggle.
- Editorial cart page, animated drawer, mascot-backed 404/500 states.
- Every effect is gated behind `prefers-reduced-motion` and degrades to a static layout.

## Shopify theme (native)
The Shopify theme lives at the **repository root** — `layout/`, `templates/`, `sections/`,
`snippets/`, `assets/`, `config/`, `locales/` — because Shopify's GitHub integration only
connects a branch whose theme sits at the top level. The Next.js storefront in `app/`,
`components/` and `lib/` shares the same checkout and is ignored by Shopify's sync.

The theme carries the same signature sections — a scroll-snapped campaign rail, a scroll-lit
manifesto, a sticky-column lookbook and a CSS-3D world orbit — all in vanilla JS, all with bundled
media, plus pointer-depth tilt on cards and the hero.

It is a complete Online Store 2.0 theme — every required template, all seven classic
customer-account templates, a password page, gift card, blog + article, cart, search,
collection and 404, with self-hosted fonts and no third-party requests.

```bash
npm run theme:check   # Shopify's own theme-check engine + structural rules → 0 offenses
npm run theme:zip     # builds unfolds-theme.zip for Admin → Themes → Upload theme
```

Setup steps (products, spec tags, collections, pages, blog, accounts, payments) are in
`THEME.md`.

## Quality notes
- `AUDIT.md` — self-assessment, bugs found and fixed, and the deliberately honest gaps.
- Sample data is disclosed in copy; checkout stays disabled until Shopify is connected.
- 404s return real 404s; all internal links verified (25 routes).
