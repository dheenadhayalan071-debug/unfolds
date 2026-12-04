# UNFOLDS — Shopify Liquid theme

A native Shopify Online Store 2.0 theme that mirrors the Next.js storefront design system.
It lives at the **repository root** (`layout/`, `templates/`, `sections/`, `snippets/`,
`assets/`, `config/`, `locales/`) because Shopify's GitHub integration only connects a
branch whose theme files are at the top level. The Next.js app (`app/`, `components/`,
`lib/`, `public/`) sits alongside it and is ignored by Shopify's sync.

Palette:
ink `#111111`, bone `#F3F0E9`, smoke `#292929`, olive `#777B62`, sand `#B7A895`,
wine `#703C43`, brand orange `#D96929`; Space Grotesk / Inter / Cormorant Garamond.

**Validity:** `npm run theme:check` runs Shopify's own `@shopify/theme-check-node` engine plus the
structural rules it does not cover. Current result:

```
theme-check: 0 offense(s) · structural: 0 error(s) · 78 files
✓ theme is structurally complete and passes every Shopify theme-check rule.
```

## Connect this repo in Shopify (GitHub integration)
Shopify Admin → Online Store → Themes → **Add theme → Connect from GitHub** → pick this
repository and the branch. The branch must contain `layout/theme.liquid`,
`config/settings_schema.json` and `templates/index.json` **at the repository root** — that is
how it is laid out here, so the branch validates as a theme and the "Connect" button is enabled.

## Upload to Shopify
```bash
npm run theme:zip     # writes unfolds-theme.zip from the theme folders at the repo root
```
Shopify Admin → Online Store → Themes → **Add theme → Upload theme file** → pick the zip.

Or with the Shopify CLI, from the repository root:

```bash
shopify theme push  --path .                     # upload as a new theme
shopify theme dev   --path .                     # live preview
shopify theme check --path .                     # same rules as npm run theme:check
```

## Store setup after upload
1. **Products** — create your printed tote bags: title, INR price, images (front, back, print
   close-up, lifestyle), colour variants.
2. **Specs** — write spec tags as `Material : 220 GSM canvas`, `Dimensions : 38 × 40 cm`,
   `Care : Cold wash, inside out`. Any tag containing `:` renders as a row in the spec table.
   Nothing is invented by the theme: an empty spec list stays empty.
3. **Collections** — create a collection with handle `frontpage` for the homepage drop, then
   CHARacter Club / Offbeat / Little Things / After Hours / Culture Studies collections. The
   homepage collection worlds are section blocks, so they never claim stock that does not exist.
4. **Pages** — create pages with handles `about`, `our-world` and `contact` to power the custom
   templates and the header/footer links.
5. **Blog** — create a blog (handle `news`) for the `blog.json` / `article.json` templates.
6. **Accounts** — enable classic customer accounts to use the bundled account templates, or keep
   new customer accounts (the theme links to whichever is active).
7. **Payments** — accept a payment provider in Shopify Payments settings. Checkout is Shopify's
   own; the theme never simulates a payment.

## Signature sections (mirroring the Next.js site)
| Section | What it does | Degrades to |
|---|---|---|
| `unfolds-campaign-rail` | horizontal, scroll-snapped index of five frames with arrow controls | native horizontal scroll; arrows disable at the ends |
| `unfolds-manifesto` | dark band whose text lights up word by word while scrolling | fully legible static paragraph under reduced motion |
| `unfolds-lookbook` | three campaign plates beside a sticky quote column | ordinary stacked column under 960 px |
| `unfolds-orbit` | the collection worlds on a CSS-3D ring ‐ cards counter-rotate to stay readable; drag, arrows, slow drift | static ring under reduced motion; all cards remain links |

All of them ship with bundled campaign stills, so they never render empty, and every image,
caption, link and principle is editable (or removable) in the theme editor.

The theme also carries the site's pointer-depth behaviour on capable devices: collection cards,
product cards and orbit cards lean a few degrees toward the cursor, and the hero content and film
drift in opposite directions. It is disabled for touch, for `prefers-reduced-motion`, and it never
gates any content or link.

## Bundled media
The theme ships with its own imagery so it never renders empty — replace any of it from the
theme editor and the bundled file stops being used:

| Asset | Used by | Replace via |
|---|---|---|
| `hero-02.jpg` + `hero.mp4` | hero film + poster | Hero section → Poster image / Background video |
| `campaign-02.jpg` + `campaign.mp4` | campaign film + poster | Campaign section → Campaign image / Campaign video |
| `character-art.jpg` | character universe | Character section → Character artwork |
| `studio-02.jpg` | print studio | Print studio section → Studio image |
| `og-image.jpg`, `favicon.png`, `apple-touch-icon.png` | social card, browser tab, home screen | Theme settings → Brand → Logo / Favicon |
| `brand-lockup.png`, `brand-logo.png` | header and footer wordmark | Theme settings → Brand → Logo |

Films are silent H.264 with `+faststart` (2.3 MB and 1.7 MB) and are skipped under
`prefers-reduced-motion`, where the poster still shows.

## Templates
| Template | Contents |
|---|---|
| `index.json` | hero (video/poster), marquee, statement, product grid, character, world orbit, campaign, campaign rail, print studio, manifesto, lookbook, newsletter |
| `product.json` | gallery + thumbs, variant picker, spec tags, add to bag, dynamic checkout button, related products |
| `collection.json` | product grid, tag filters, pagination |
| `list-collections.json` | collection worlds |
| `cart.json` | quantity updates, subtotal, checkout |
| `search.json` | product search results |
| `page.json`, `page.about.json`, `page.our-world.json` | editorial pages |
| `blog.json`, `article.json` | studio notes, article layout, comments |
| `customers/account, addresses, login, order, register, activate_account, reset_password` | full classic customer accounts |
| `password.json` + `layout/password.liquid` | storefront password page |
| `gift_card.liquid` | printable gift card (standalone, `{% layout none %}`) |
| `404.json` | branded 404 |

## Behaviour
- AJAX add-to-cart with a slide-out bag drawer and a native form fallback; Shopify's dynamic
  checkout button submits straight through (the JS never intercepts it).
- Live cart count and quantity edits via `/cart/change.js`.
- Full-screen mobile menu, Escape to close, `aria-expanded` / `aria-hidden` kept in sync, body
  scroll lock, focus returned to the trigger.
- Scroll reveals via IntersectionObserver, disabled under `prefers-reduced-motion`.
- Self-hosted woff2 fonts (no third-party requests, no layout shift, no `fonts.gstatic.com`).

## Honesty rules baked into the theme
- Printed tote bags only — no embroidery, no apparel anywhere in the copy or the presets.
- No fake reviews, ratings, stock counters or "X people viewing" widgets.
- Empty collections say so ("Nothing here yet… we only list products that exist") instead of
  showing fake products.
- No brand tagline is used in any template, section label or default.
