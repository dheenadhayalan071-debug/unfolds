# UNFOLDS — printed tote bags, original artwork

**Live:** https://unfolds.vercel.app · **Shopify theme:** `shopify-theme/` · **Audit:** `AUDIT.md`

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
- **Shopify** — headless-ready (`lib/shopify.ts`) + native Liquid theme in `shopify-theme/`.

## Demo data honesty
All 8 products are **demo data**, labelled “DEMO PRODUCT” in the UI. No fake testimonials, ratings, stock counts or payment confirmations. Checkout shows an explicit “payment not connected” state until Shopify credentials are set.

## Environment
Deployed on Vercel (project `unfolds`). Copy `.env.example` to `.env.local` for local work:
- `NEXT_PUBLIC_SITE_URL` — canonical URL used by sitemap/OG.
- `NEWSLETTER_WEBHOOK_URL` — any endpoint accepting `{"email": "..."}`. Without it, `/api/newsletter` returns an honest “not connected” message instead of pretending.
- Shopify Storefront keys (optional, headless only).

## Connect Shopify (headless)
Set the Storefront keys above, then map Storefront API products into the `Product` shape in `lib/products.ts`. Cart/checkout helpers are in `lib/shopify.ts`.

## Assets to replace
- `public/images/hero-poster.jpg`, `campaign.jpg`, `studio.jpg`, `tote-flatlay.jpg`, `character-art.jpg` — AI-generated placeholders.
- **Logo (done):** the supplied UNFOLDS artwork is now live. The tagline “CARRY UR STYLE” was removed at the brand’s request; the sun mark + wordmark were background-keyed, colour-flattened, upscaled and exported to `public/brand/`:
  - `unfolds-lockup.png` — horizontal header lockup
  - `unfolds-logo.png` — stacked logo (footer, intro loader)
  - `unfolds-mark.png` — sun mark
  - `unfolds-wordmark.png` — wordmark only
  - `og-image.jpg` — social share card
  - Note: no tagline appears in any asset, page or theme.
  App icons are generated from the mark (`app/icon.png`, `app/apple-icon.png`), and the Shopify theme bundles `brand-lockup.png` / `brand-logo.png`.
- **Campaign video:** set `heroVideo: "/videos/hero.mp4"` in `lib/brand.ts` after adding a compressed H.264 MP4 (muted, < 6 MB). Until then an animated poster with film grain is used — no broken video requests.
- **Product photography:** products render as original SVG totes (`components/ToteVisual.tsx`) so every card is unique and on-brand; replace with real shots under `/public/images/products/` when the shoot is ready.

## Quality notes
- `AUDIT.md` — self-assessment, bugs found and fixed, and the deliberately honest gaps.
- Demo data is labelled in UI; checkout is disabled until Shopify is connected.
- 404s return real 404s; all internal links verified (25 routes).
