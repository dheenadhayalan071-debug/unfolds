"use client";

import Link from "next/link";
import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Check, Minus, Plus, RefreshCcw, ShieldCheck, Truck } from "lucide-react";
import { type Product, inr, PRODUCTS } from "@/lib/products";
import { useCart } from "@/lib/cart";
import ProductGallery from "@/components/ProductGallery";
import ProductCard from "@/components/ProductCard";
import Accordion from "@/components/Accordion";
import RelatedRail from "@/components/RelatedRail";
import StickyBuyBar from "@/components/StickyBuyBar";
import SplitText from "@/components/SplitText";
import Tote3D from "@/components/Tote3D";

const SWATCH: Record<string, string> = {
  Natural: "#E9E4D8",
  Black: "#111111",
  Bone: "#F3F0E9",
  Olive: "#777B62",
  Wine: "#703C43",
  Sand: "#B7A895",
};

export default function ProductView({ product }: { product: Product }) {
  const p = product;
  const [color, setColor] = useState(p?.colors[0] ?? "Natural");
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const { add, setOpen } = useCart();
  const soldOut = p.availability === "sold-out";
  const related = PRODUCTS.filter((x) => x.slug !== p.slug && x.collection === p.collection);
  const fallback = PRODUCTS.filter((x) => x.slug !== p.slug).slice(0, 4);
  const rail = (related.length > 1 ? related : fallback).slice(0, 6);

  const handleAdd = () => {
    if (soldOut) return;
    add(p, color, qty);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 2200);
    setOpen(true);
  };

  const facts = [
    { label: "Dimensions", value: p.dimensions },
    { label: "Material", value: p.material },
    { label: "Care", value: p.care },
  ];

  return (
    <div className="min-h-screen bg-bone pb-24 pt-24">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <nav aria-label="Breadcrumb" className="text-[10px] font-bold uppercase tracking-[0.22em]">
          <Link href="/" className="hover:text-wine">HOME</Link>
          <span className="mx-2 opacity-40">/</span>
          <Link href="/shop" className="hover:text-wine">SHOP</Link>
          <span className="mx-2 opacity-40">/</span>
          <Link href={`/collections/${p.collection}`} className="hover:text-wine">{p.collectionLabel}</Link>
          <span className="mx-2 opacity-40">/</span>
          <span className="text-smoke/60">{p.name}</span>
        </nav>

        <div className="mt-8 grid gap-12 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
          <ProductGallery product={p} color={color} />

          <div className="lg:sticky lg:top-24 lg:self-start">
            <p className="eyebrow text-oliveInk">
              {p.collectionLabel} · {p.printLabel}
            </p>
            <SplitText text={p.name} as="h1" className="display-xl mt-3 text-4xl md:text-5xl" />

            <div className="mt-5 flex items-end gap-3">
              <p className="font-display text-3xl font-bold">{inr(p.price)}</p>
              {p.compareAt && <p className="pb-1 text-lg text-smoke/50 line-through">{inr(p.compareAt)}</p>}
              <span
                className={`ml-auto flex items-center gap-2 text-[10px] uppercase tracking-[0.25em] ${
                  soldOut ? "text-smoke/60" : p.availability === "low-stock" ? "text-wine" : "text-oliveInk"
                }`}
              >
                <span className={`h-1.5 w-1.5 rounded-full ${soldOut ? "bg-smoke/50" : p.availability === "low-stock" ? "bg-wine" : "bg-oliveInk"}`} />
                {soldOut ? "SOLD OUT" : p.availability === "low-stock" ? "LOW STOCK" : "AVAILABLE"}
              </span>
            </div>

            <p className="mt-6 leading-relaxed text-smoke">{p.description}</p>

            <div className="mt-8">
              <div className="flex items-baseline justify-between">
                <p className="text-[11px] font-bold uppercase tracking-[0.22em]">Colour</p>
                <p className="text-xs text-smoke/60">{color}</p>
              </div>
              <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Choose a colour">
                {p.colors.map((c) => (
                  <button
                    key={c}
                    onClick={() => setColor(c)}
                    aria-pressed={color === c}
                    className={`flex items-center gap-2 border px-3 py-2 text-xs transition ${
                      color === c ? "border-ink bg-ink text-bone" : "border-ink/25 hover:border-ink"
                    }`}
                  >
                    <span
                      className="h-4 w-4 rounded-full border border-black/20"
                      style={{ background: SWATCH[c] ?? "#E9E4D8" }}
                      aria-hidden
                    />
                    {c}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-6 flex items-center gap-4">
              <p className="text-[11px] font-bold uppercase tracking-[0.22em]">Qty</p>
              <div className="flex items-center border border-ink/25">
                <button aria-label="Decrease quantity" onClick={() => setQty(Math.max(1, qty - 1))} className="px-4 py-2 hover:bg-ink hover:text-bone">
                  <Minus size={14} />
                </button>
                <span className="w-10 text-center">{qty}</span>
                <button aria-label="Increase quantity" onClick={() => setQty(qty + 1)} className="px-4 py-2 hover:bg-ink hover:text-bone">
                  <Plus size={14} />
                </button>
              </div>
            </div>

            <button
              id="buy-cta"
              disabled={soldOut}
              onClick={handleAdd}
              className="group mt-7 flex w-full items-center justify-center gap-3 bg-ink py-5 text-xs font-bold uppercase tracking-widest2 text-bone transition hover:bg-wine disabled:cursor-not-allowed disabled:opacity-40"
            >
              {soldOut ? (
                "SOLD OUT"
              ) : added ? (
                <>
                  ADDED TO BAG <Check size={16} />
                </>
              ) : (
                <>
                  ADD TO BAG — {inr(p.price * qty)}
                  <ArrowRight size={15} className="transition group-hover:translate-x-1" />
                </>
              )}
            </button>

            <p className="mt-3 text-[11px] text-smoke/60">
              Checkout is not connected yet — no payment is taken on this page.
            </p>

            <ul className="mt-6 grid gap-3 border-y border-ink/12 py-5 text-xs text-smoke/80 sm:grid-cols-3">
              <li className="flex items-start gap-2"><Truck size={15} className="mt-0.5 shrink-0" /> Dispatched in 2–4 business days</li>
              <li className="flex items-start gap-2"><RefreshCcw size={15} className="mt-0.5 shrink-0" /> 7-day returns on unused totes</li>
              <li className="flex items-start gap-2"><ShieldCheck size={15} className="mt-0.5 shrink-0" /> Printed, never embroidered</li>
            </ul>

            <Accordion
              className="mt-6"
              items={[
                {
                  title: "Details & specifications",
                  body: (
                    <dl className="space-y-2">
                      {facts.map((f) => (
                        <div key={f.label} className="flex justify-between gap-6">
                          <dt className="text-smoke/60">{f.label}</dt>
                          <dd className="text-right text-ink">{f.value}</dd>
                        </div>
                      ))}
                      <p className="pt-2 text-[11px] text-smoke/60">
                        Specifications shown are sample placeholders — confirm the real numbers before launch.
                      </p>
                    </dl>
                  ),
                },
                {
                  title: "Print & artwork",
                  body: (
                    <p>
                      Artwork is original to UNFOLDS and printed on the front panel; the back stays clean canvas. Prints are
                      applied to fabric, never stitched — no embroidery anywhere in the range.
                    </p>
                  ),
                },
                {
                  title: "Shipping & returns",
                  body: (
                    <p>
                      Orders ship across India within 2–4 business days once payments are live. Returns accepted on unused totes
                      within 7 days. <Link href="/shipping" className="underline hover:text-wine">Shipping</Link> ·{" "}
                      <Link href="/returns" className="underline hover:text-wine">Returns</Link>
                    </p>
                  ),
                },
                {
                  title: "Care",
                  body: <p>{p.care} Turn the bag inside out, avoid ironing directly over the print, and air-dry flat.</p>,
                },
              ]}
            />
          </div>
        </div>

        <motion.section
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mt-20 border-t border-ink/12 pt-12"
          aria-label="360 degree view"
        >
          <div className="grid gap-10 md:grid-cols-2 md:items-center">
            <div>
              <p className="eyebrow text-oliveInk">360° object</p>
              <h2 className="display-xl mt-3 text-3xl md:text-4xl">
                TURN IT
                <br />
                AROUND.
              </h2>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-smoke">
                Front print, back panel, gusset and handle — drag the bag to see how it is built. Same canvas from every angle, and never a stitch of embroidery.
              </p>
              <p className="mt-5 text-[10px] uppercase tracking-[0.28em] text-smoke/50">{p.dimensions} · {p.material}</p>
            </div>
            <div className="relative overflow-hidden border border-ink/12 bg-[#EDE7DA] px-4 py-6">
              <Tote3D product={p} />
            </div>
          </div>
        </motion.section>

        <motion.section
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mt-24 border-t border-ink/12 pt-12"
          aria-label="Print detail"
        >
          <div className="grid gap-8 md:grid-cols-[1fr_1.4fr] md:items-center">
            <div>
              <p className="eyebrow text-oliveInk">Print detail</p>
              <h2 className="display-xl mt-3 text-3xl md:text-4xl">THE MARK<br />IN THE CANVAS.</h2>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-smoke">
                Ink sits in the weave, not on top of it. Up close you can see the canvas grain under the{" "}
                {p.printLabel.replace(/\s*print$/i, "").toLowerCase()} print — the reason we print rather than embroider.
              </p>
            </div>
            <div className="relative aspect-[16/9] overflow-hidden bg-[#E9E4D8]">
              <div className="absolute inset-0 grid scale-[2.2] place-items-center opacity-90">
                <ProductArtifact print={p.print} accent={p.accent} />
              </div>
              <span className="absolute bottom-3 left-3 bg-bone/85 px-2 py-1 text-[10px] uppercase tracking-[0.22em]">Macro — print surface</span>
            </div>
          </div>
        </motion.section>

        {rail.length > 0 && (
          <section className="mt-24" aria-label="You may also like">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="eyebrow text-oliveInk">Bought together</p>
                <h2 className="display-xl mt-3 text-3xl md:text-4xl">YOU MAY ALSO LIKE</h2>
              </div>
              <Link href="/shop" className="link-draw text-[11px] font-bold uppercase tracking-[0.2em]">All totes</Link>
            </div>
            <div className="mt-6">
              <RelatedRail label="Related products">
                {rail.map((r) => (
                  <div key={r.slug} className="w-[74vw] shrink-0 snap-start sm:w-[42vw] lg:w-[23%]">
                    <ProductCard product={r} />
                  </div>
                ))}
              </RelatedRail>
            </div>
          </section>
        )}
      </div>

      <StickyBuyBar product={p} onAdd={handleAdd} />
    </div>
  );
}

/** Oversized print artwork used for the macro strip. */
function ProductArtifact({ print, accent }: { print: Product["print"]; accent: string }) {
  return (
    <svg viewBox="0 0 200 200" className="h-full w-full" aria-hidden>
      <defs>
        <pattern id="weave" width="6" height="6" patternUnits="userSpaceOnUse">
          <path d="M0 3h6M3 0v6" stroke="rgba(0,0,0,.12)" strokeWidth="0.6" />
        </pattern>
      </defs>
      <rect width="200" height="200" fill="#EDE8DC" />
      <rect width="200" height="200" fill="url(#weave)" />
      <g transform="translate(100 100)" fill="none" stroke={accent} strokeWidth="3" strokeLinecap="round">
        {print === "character" && (
          <>
            <circle cx="0" cy="-10" r="34" />
            <circle cx="-12" cy="-16" r="4" fill={accent} />
            <circle cx="12" cy="-16" r="4" fill={accent} />
            <path d="M-14 6q14 14 28 0" />
          </>
        )}
        {print === "orbit" && (
          <>
            <ellipse rx="58" ry="24" />
            <ellipse rx="24" ry="58" />
            <circle r="8" fill={accent} />
          </>
        )}
        {print === "bloom" && <path d="M0 40c-30-20-30-60 0-70 30 10 30 50 0 70Z" />}
        {print === "wave" && <path d="M-60 0q20-26 40 0t40 0 40 0" />}
        {print === "moon" && (
          <>
            <circle r="40" />
            <path d="M8-34a40 40 0 1 0 0 68 30 30 0 1 1 0-68Z" fill={accent} stroke="none" />
          </>
        )}
        {print === "grid" && (
          <>
            <rect x="-44" y="-44" width="88" height="88" />
            <path d="M-44-14h88M-44 14h88M-14-44v88M14-44v88" />
          </>
        )}
        {print === "type" && (
          <>
            <rect x="-46" y="-46" width="92" height="92" />
            <path d="M-22-18h44M0-18v40" strokeWidth="6" />
          </>
        )}
        {print === "abstract" && (
          <>
            <path d="M-46-20q30-30 60 0t-60 40" />
            <circle cx="28" cy="-28" r="10" fill={accent} stroke="none" />
          </>
        )}
      </g>
    </svg>
  );
}
