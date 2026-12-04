# UNFOLDS — 3D & immersion blueprint

The goal: make the storefront feel like an object you can handle, not a page you scroll.
Everything below ships today in the Next.js app; the Shopify theme keeps its current flat
treatment until the 3D layer is ported (see Roadmap).

## Principles

1. **Depth must mean something.** Every Z plane separates things that are genuinely apart —
   film behind, type in front, product between them. No decoration for its own sake.
2. **The product is the hero.** The tote gets a real, draggable 3D body because that is the
   thing being sold; campaigns stay photographic, because photography is better than a fake 3D scene.
3. **One rAF loop per effect, ever.** CSS transforms written directly by a single loop; no
   React renders during motion, no scroll-triggered re-renders.
4. **Nothing traps the visitor.** Every 3D element has a flat, static, keyboard-reachable state.
   Reduced motion stops auto-rotation and the shader; the content never depends on the effect.

## The system

| Layer | Component | What it does | Fallback |
|---|---|---|---|
| Scene | `.scene` / `.depth` in `globals.css` | sets perspective + `preserve-3d` for children | normal flow |
| Pointer lean | `components/Tilt.tsx` | card leans toward the cursor, specular sheen follows | static card |
| Product body | `components/Tote3D.tsx` | five CSS planes (front, back, two gussets, handles) on a Z axis; drag to spin with inertia; FRONT / BACK / SPIN presets | front face only |
| Worlds | `components/WorldOrbit.tsx` | five collection cards orbiting a Y-axis carousel; cards counter-rotate so they always face the viewer; drag / arrows / slow drift | ordinary grid + links |
| Hero | `components/home/Hero.tsx` | whole composition leans a few degrees to the cursor; headline sits 48 px forward of the film | flat hero |
| Atmosphere | `components/InkField.tsx` | hand-written WebGL fragment shader — domain-warped fbm reading as ink blooming in water, brand-orange bloom, vignette | CSS radial gradients behind it |
| Product page | `components/ProductView.tsx` | "TURN IT AROUND" band with the 3D tote between the buy box and the print-detail strip | spec sheet only |
| Spotlight | `app/page.tsx` | featured tote on a dark 3D stage beside the two product cards | imagery |

## Geometry notes (Tote3D)

The bag is `--w × --h × --d` (250 × 292 × 74 CSS px, 200 × 234 × 58 on phones):

- front `translateZ(d/2)`
- back `rotateY(180deg) translateZ(d/2)`
- gussets `rotateY(±90deg) translateZ(w/2)`, width `d`
- handles are border arches at `top:-50px`, one per face, `backface-visibility:hidden`

Rotation state lives in a ref (`ry`, `rx`, velocity, target), painted once per frame, so a
drag never triggers a React update. Idle turntable resumes ~0.75 s after the bag settles.
The print is the same vector artwork the flat product cards use, so colourways stay honest:
black canvas inverts the ink, sand tints the shell.

## Performance budget

- No three.js, no model files, no textures: the 3D layer adds **~9 KB** of JS and zero network requests.
- WebGL: one context, DPR capped at 1.5, ~30 fps, paused via `IntersectionObserver` when off screen,
  context-loss handled, and a static frame under reduced motion.
- All loops stop when the section leaves the viewport; transforms are promoted with `will-change`
  only on the moving element.
- Shader compiles are guarded: a failure leaves the gradient and hides the canvas instead of throwing.

## Accessibility

- The tote is a labelled `group`; rotation is available through real buttons, not only dragging.
- Orbit cards are ordinary links in DOM order, always facing the camera, so they stay readable and focusable.
- `prefers-reduced-motion` removes auto-rotation, drift, shader animation and the scroll-driven lean.
- Nothing is drag-only: every interaction has a click/keyboard equivalent.

## Roadmap

1. **Theme parity** — the same tote and orbit as vanilla CSS 3D in `assets/unfolds.css` + `unfolds.js`.
2. **Real product renders** — replace the CSS tote with photographic turntable frames per colourway
   when shoots exist (same drag API, `<Tote3D>` swapped to `<ToteFrames>`).
3. **WebGL tote** — if a model is ever produced, three.js can take over the PDP stage behind the same
   component boundary; the CSS version remains the low-end fallback.
4. **Sound** — a single, muted-by-default studio ambience cue on the 3D stage, opt-in only.
