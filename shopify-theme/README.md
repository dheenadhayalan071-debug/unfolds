# UNfolds — Shopify Liquid theme

A native Shopify theme that mirrors the Next.js storefront design system:
ink `#111111`, bone `#F3F0E9`, olive `#777B62`, sand `#B7A895`, wine `#703C43`,
Space Grotesk / Inter / Cormorant Garamond.

## Upload to Shopify
1. Zip the contents of this folder (`layout/`, `templates/`, `sections/`, `snippets/`, `assets/`, `config/`, `locales/`).
2. Shopify Admin → Online Store → Themes → **Add theme → Upload theme file**.
3. Create a collection with handle `frontpage` for the homepage drop (or re-point the section).
4. Add your real printed tote products: title, INR price, images, colour variants, and
   optional spec tags written as `Material : 220 GSM canvas` / `Dimensions : 38 × 40 cm`
   (they render as the spec table on the product page). Tag demo products with `demo`
   so they are clearly labelled.
5. Create pages with handles `about` and `our-world` to use the custom page templates.

## Templates included
| Template | Sections |
|---|---|
| `index.json` | hero, marquee, statement, product grid, character, collections, campaign, studio, newsletter |
| `product.json` | gallery + thumbs, variants, spec tags, add to bag, dynamic checkout button, related products |
| `collection.json` | product grid, tag filters, pagination |
| `list-collections.json` | collection worlds |
| `cart.json` | quantity updates, subtotal, checkout |
| `search.json` | product search results |
| `page.json`, `page.about.json`, `page.our-world.json` | editorial pages |
| `404.json` | branded 404 |

## Behaviour
- AJAX add-to-cart with a slide-out bag drawer, plus a native form fallback.
- Live cart count, quantity changes via `/cart/change.js`.
- Mobile full-screen menu, Escape to close, body scroll lock.
- Scroll reveals via IntersectionObserver; disabled for `prefers-reduced-motion`.
- All artwork/imagery is sourced from theme settings and product images — no stock photos of unrelated products.

## Notes
- This theme prints only tote bags; nothing references embroidery or apparel.
- Checkout is Shopify's native secure checkout — no fake payment states.
- Customer account templates are not included; use Shopify's new customer accounts,
  or add `templates/customers/*.liquid` before switching to classic accounts.
