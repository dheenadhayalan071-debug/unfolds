"use client";
import Link from "next/link";
import { useState } from "react";
import { type Product, inr, PRODUCTS } from "@/lib/products";
import { useCart } from "@/lib/cart";
import ToteVisual from "@/components/ToteVisual";
import ProductCard from "@/components/ProductCard";
import Image from "next/image";

export default function ProductView({ product }: { product: Product }) {
  const p = product;
  const [color, setColor] = useState(p?.colors[0] ?? "Natural");
  const [qty, setQty] = useState(1);
  const [view, setView] = useState(0);
  const { add } = useCart();
  const soldOut = p.availability === "sold-out";
  const views = [
    { label: "Front", desc: "Front print" },
    { label: "Back", desc: "Clean back — no print" },
    { label: "Print close-up", desc: "Print detail" },
    { label: "Lifestyle", desc: "In the wild" },
  ];
  const related = PRODUCTS.filter((x) => x.collection === p.collection && x.slug !== p.slug).slice(0, 4);
  return (
    <div className="pt-28 pb-24 bg-bone min-h-screen">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <nav aria-label="Breadcrumb" className="text-[11px] tracking-widest2 font-bold">
          <Link href="/" className="hover:text-wine">HOME</Link>
          <span className="mx-2 opacity-40">/</span>
          <Link href="/shop" className="hover:text-wine">SHOP</Link>
          <span className="mx-2 opacity-40">/</span>
          <Link href={`/collections/${p.collection}`} className="hover:text-wine">{p.collectionLabel.toUpperCase()}</Link>
          <span className="mx-2 opacity-40">/</span>
          <span className="text-smoke/60">{p.name.toUpperCase()}</span>
        </nav>
        <div className="mt-8 grid gap-12 lg:grid-cols-2">
          <div>
            <div className="relative bg-[#E9E4D8] aspect-[4/5] grid place-items-center p-10">
              {soldOut && <span className="absolute inset-0 grid place-items-center bg-bone/60 z-10"><span className="border border-ink px-4 py-2 text-xs tracking-widest2 bg-bone">SOLD OUT</span></span>}
              {view === 3 ? (
                <div className="absolute inset-0">
                  <Image src="/images/campaign.jpg" alt={`Lifestyle imagery for ${p.name}`} fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
                  <span className="absolute bottom-4 right-4 bg-ink text-bone text-[10px] tracking-widest2 px-2 py-1">ILLUSTRATIVE LIFESTYLE</span>
                </div>
              ) : (
                <ToteVisual print={p.print} accent={p.accent} color={color} blank={view === 1} className={`h-full w-auto drop-shadow-2xl transition-transform duration-500 ${view === 2 ? "scale-150" : ""}`} />
              )}
              <span className="absolute bottom-4 left-4 text-[11px] tracking-widest2 bg-bone/80 px-2 py-1">{views[view].label.toUpperCase()} — {views[view].desc}</span>
            </div>
            <div className="mt-4 grid grid-cols-4 gap-2" role="tablist" aria-label="Product views">
              {views.map((v, i) => (
                <button key={v.label} role="tab" aria-selected={view === i} onClick={() => setView(i)} className={`border px-2 py-3 text-[10px] tracking-widest2 ${view === i ? "bg-ink text-bone border-ink" : "border-ink/25 hover:border-ink"}`}>{v.label.toUpperCase()}</button>
              ))}
            </div>
          </div>
          <div>
            <p className="eyebrow text-oliveInk">{p.collectionLabel} · {p.printLabel}</p>
            <h1 className="display-xl text-4xl md:text-6xl mt-3">{p.name}</h1>
            <p className="mt-4 font-display text-3xl font-bold">{inr(p.price)}</p>
            <p className={`mt-2 text-[11px] tracking-widest2 ${p.availability === "low-stock" ? "text-wine" : "text-oliveInk"}`}>
              {p.availability === "in-stock" ? "AVAILABLE" : p.availability === "low-stock" ? "LOW STOCK" : "SOLD OUT"}
            </p>
            <p className="mt-6 leading-relaxed text-smoke">{p.description}</p>
            <dl className="mt-8 space-y-3 text-sm border-t border-ink/10 pt-6">
              <div className="flex justify-between gap-4"><dt className="text-smoke/60">Dimensions</dt><dd>{p.dimensions}</dd></div>
              <div className="flex justify-between gap-4"><dt className="text-smoke/60">Material</dt><dd>{p.material}</dd></div>
              <div className="flex justify-between gap-4"><dt className="text-smoke/60">Care</dt><dd className="text-right">{p.care}</dd></div>
            </dl>
            <p className="mt-3 text-[11px] text-smoke/60">Dimensions and material shown are demo placeholders — confirm the real specifications before launch.</p>
            <div className="mt-8">
              <p className="text-[11px] tracking-widest2 font-bold">COLOUR</p>
              <div className="mt-3 flex gap-2">
                {p.colors.map((c) => (
                  <button key={c} onClick={() => setColor(c)} aria-pressed={color === c} className={`px-4 py-2 text-xs border ${color === c ? "bg-ink text-bone border-ink" : "border-ink/30"}`}>{c}</button>
                ))}
              </div>
            </div>
            <div className="mt-6 flex items-center gap-4">
              <p className="text-[11px] tracking-widest2 font-bold">QTY</p>
              <div className="flex items-center border border-ink/25">
                <button aria-label="Decrease quantity" onClick={() => setQty(Math.max(1, qty - 1))} className="px-4 py-2">−</button>
                <span className="w-8 text-center">{qty}</span>
                <button aria-label="Increase quantity" onClick={() => setQty(qty + 1)} className="px-4 py-2">+</button>
              </div>
            </div>
            <button disabled={soldOut} onClick={() => add(p, color, qty)} className="mt-8 w-full bg-ink text-bone py-5 text-xs tracking-widest2 font-bold hover:bg-wine transition disabled:opacity-40 disabled:cursor-not-allowed">
              {soldOut ? "SOLD OUT" : "ADD TO BAG"}
            </button>
            <p className="mt-4 text-xs text-smoke/60">Checkout is not connected yet — no payment is taken on this page.</p>
            <ul className="mt-6 space-y-2 border-t border-ink/10 pt-5 text-xs text-smoke/80">
              <li>· Dispatched in 2–4 business days across India</li>
              <li>· 7-day returns on unused totes — <Link href="/returns" className="underline hover:text-wine">read policy</Link></li>
              <li>· Printed, never embroidered. Tote bags only.</li>
            </ul>
          </div>
        </div>
        {related.length > 0 && (
          <section className="mt-24" aria-label="You may also like">
            <h2 className="display-xl text-3xl">YOU MAY ALSO LIKE</h2>
            <div className="mt-8 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((r) => <ProductCard key={r.slug} product={r} />)}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
