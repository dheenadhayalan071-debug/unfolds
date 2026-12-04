"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Minus, Plus, ShieldCheck, Trash2, Truck } from "lucide-react";
import { useCart } from "@/lib/cart";
import { PRODUCTS, inr } from "@/lib/products";
import ToteVisual from "@/components/ToteVisual";
import ProductCard from "@/components/ProductCard";
import { Mascot } from "@/components/ToteVisual";

export default function CartPage() {
  const { lines, setQty, remove, subtotal } = useCart();
  const suggestion = PRODUCTS.find((p) => !lines.some((l) => l.product.slug === p.slug));

  return (
    <div className="min-h-screen bg-bone pb-24 pt-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow text-oliveInk">Shopping bag</p>
            <h1 className="display-xl mt-3 text-5xl md:text-7xl">YOUR BAG.</h1>
          </div>
          <p className="text-xs uppercase tracking-[0.22em] text-smoke/60">
            {lines.length} {lines.length === 1 ? "piece" : "pieces"} · prices in INR
          </p>
        </div>

        {lines.length === 0 ? (
          <div className="mt-14 grid place-items-center border border-dashed border-ink/25 px-6 py-16 text-center">
            <Mascot mood="thinking" className="h-28 w-28 opacity-80" />
            <p className="mt-6 font-display text-2xl uppercase">Your bag is empty.</p>
            <p className="mt-2 max-w-sm text-sm text-smoke/70">Your imagination shouldn&apos;t be. Start with a print that says something.</p>
            <Link href="/shop" className="mt-7 inline-flex items-center gap-2 bg-ink px-7 py-4 text-xs font-bold uppercase tracking-widest2 text-bone transition hover:bg-wine">
              EXPLORE THE DROP <ArrowRight size={15} />
            </Link>
          </div>
        ) : (
          <div className="mt-10 grid gap-10 lg:grid-cols-[1.5fr_0.85fr]">
            <div>
              <div className="hidden grid-cols-[1fr_auto_auto] gap-4 border-b border-ink/15 pb-3 text-[10px] uppercase tracking-[0.25em] text-smoke/50 sm:grid">
                <span>Item</span>
                <span>Qty</span>
                <span className="text-right">Total</span>
              </div>
              <ul className="divide-y divide-ink/12">
                <AnimatePresence initial={false}>
                  {lines.map((l) => (
                    <motion.li
                      key={l.product.slug + l.color}
                      layout
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, x: 60 }}
                      className="grid gap-5 py-6 sm:grid-cols-[1fr_auto_auto] sm:items-center"
                    >
                      <div className="flex gap-5">
                        <Link href={`/product/${l.product.slug}`} className="grid h-28 w-24 shrink-0 place-items-center bg-[#E9E4D8] p-3">
                          <ToteVisual print={l.product.print} accent={l.product.accent} color={l.color} className="h-full" />
                        </Link>
                        <div>
                          <Link href={`/product/${l.product.slug}`} className="font-display text-sm font-bold uppercase leading-tight hover:text-wine">
                            {l.product.name}
                          </Link>
                          <p className="mt-1 text-xs text-smoke/70">
                            {l.color} · {l.product.printLabel}
                          </p>
                          <p className="mt-1 text-xs text-smoke/60">{inr(l.product.price)} each</p>
                          <button
                            onClick={() => remove(l.product.slug, l.color)}
                            className="mt-3 inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] text-smoke/60 hover:text-wine"
                          >
                            <Trash2 size={12} /> Remove
                          </button>
                        </div>
                      </div>

                      <div className="flex items-center border border-ink/20 justify-self-start">
                        <button aria-label={`Decrease quantity of ${l.product.name}`} onClick={() => setQty(l.product.slug, l.color, l.qty - 1)} className="p-2 hover:bg-ink hover:text-bone">
                          <Minus size={13} />
                        </button>
                        <span className="w-9 text-center text-sm">{l.qty}</span>
                        <button aria-label={`Increase quantity of ${l.product.name}`} onClick={() => setQty(l.product.slug, l.color, l.qty + 1)} className="p-2 hover:bg-ink hover:text-bone">
                          <Plus size={13} />
                        </button>
                      </div>

                      <p className="font-display font-bold sm:text-right">{inr(l.product.price * l.qty)}</p>
                    </motion.li>
                  ))}
                </AnimatePresence>
              </ul>

              <Link href="/shop" className="mt-6 inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] hover:text-wine">
                ← Continue shopping
              </Link>
            </div>

            <aside className="h-fit border border-ink/15 p-6 lg:sticky lg:top-24" aria-label="Order summary">
              <h2 className="font-display text-sm font-bold uppercase tracking-[0.2em]">Summary</h2>
              <dl className="mt-5 space-y-3 text-sm">
                <div className="flex justify-between">
                  <dt className="text-smoke/70">Subtotal</dt>
                  <dd className="font-display font-bold">{inr(subtotal)}</dd>
                </div>
                <div className="flex justify-between text-smoke/60">
                  <dt>Shipping</dt>
                  <dd>Calculated at checkout</dd>
                </div>
                <div className="flex justify-between border-t border-ink/12 pt-3">
                  <dt className="font-display font-bold uppercase">Total</dt>
                  <dd className="font-display text-xl font-bold">{inr(subtotal)}</dd>
                </div>
              </dl>
              <Link href="/checkout" className="mt-6 block bg-ink py-4 text-center text-xs font-bold uppercase tracking-widest2 text-bone transition hover:bg-wine">
                PROCEED TO CHECKOUT
              </Link>
              <p className="mt-3 text-center text-[11px] text-smoke/60">Payments are not connected yet — no card will be charged.</p>
              <ul className="mt-6 space-y-3 border-t border-ink/12 pt-5 text-xs text-smoke/75">
                <li className="flex items-center gap-2"><Truck size={14} /> Dispatched in 2–4 business days</li>
                <li className="flex items-center gap-2"><ShieldCheck size={14} /> Printed, never embroidered</li>
              </ul>
            </aside>
          </div>
        )}

        {suggestion && (
          <section className="mt-20" aria-label="Add another print">
            <div className="flex items-end justify-between gap-4">
              <h2 className="display-xl text-2xl md:text-3xl">ADD ANOTHER PRINT</h2>
              <Link href="/shop" className="link-draw text-[10px] uppercase tracking-[0.22em]">All totes</Link>
            </div>
            <div className="mt-6 max-w-[240px]">
              <ProductCard product={suggestion} quickAdd />
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
