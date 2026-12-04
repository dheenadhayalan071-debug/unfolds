"use client";
import Link from "next/link";
import { Minus, Plus, Trash2 } from "lucide-react";
import { useCart } from "@/lib/cart";
import { inr } from "@/lib/products";
import ToteVisual from "@/components/ToteVisual";

export default function CartPage() {
  const { lines, setQty, remove, subtotal } = useCart();
  return (
    <div className="pt-28 pb-24 bg-bone min-h-screen">
      <div className="mx-auto max-w-5xl px-5 md:px-8">
        <p className="eyebrow text-oliveInk">Shopping bag</p>
        <h1 className="display-xl text-5xl md:text-6xl mt-3">YOUR BAG.</h1>
        {lines.length === 0 ? (
          <div className="mt-16 text-center">
            <p className="text-smoke/70">Your bag is empty. Your imagination shouldn&apos;t be.</p>
            <Link href="/shop" className="inline-block mt-6 bg-ink text-bone px-7 py-4 text-xs tracking-widest2 font-bold">EXPLORE THE DROP</Link>
          </div>
        ) : (
          <>
            <div className="mt-10 divide-y divide-ink/10 border-y border-ink/10">
              {lines.map((l) => (
                <div key={l.product.slug + l.color} className="py-6 flex gap-5 items-center">
                  <div className="w-24 h-28 bg-[#E9E4D8] grid place-items-center p-3 shrink-0">
                    <ToteVisual print={l.product.print} accent={l.product.accent} color={l.color} className="h-full" />
                  </div>
                  <div className="flex-1">
                    <Link href={`/product/${l.product.slug}`} className="font-display font-bold uppercase hover:text-wine">{l.product.name}</Link>
                    <p className="text-xs text-smoke/70 mt-1">{l.color} · {inr(l.product.price)}</p>
                    <div className="mt-3 flex items-center gap-3">
                      <div className="flex items-center border border-ink/20">
                        <button aria-label="Decrease quantity" onClick={() => setQty(l.product.slug, l.color, l.qty - 1)} className="p-2"><Minus size={14} /></button>
                        <span className="w-8 text-center">{l.qty}</span>
                        <button aria-label="Increase quantity" onClick={() => setQty(l.product.slug, l.color, l.qty + 1)} className="p-2"><Plus size={14} /></button>
                      </div>
                      <button aria-label="Remove item" onClick={() => remove(l.product.slug, l.color)} className="text-smoke/60 hover:text-wine"><Trash2 size={16} /></button>
                    </div>
                  </div>
                  <p className="font-display font-bold">{inr(l.product.price * l.qty)}</p>
                </div>
              ))}
            </div>
            <div className="mt-8 flex flex-col sm:flex-row justify-between gap-6 items-start sm:items-center">
              <p className="font-display font-bold text-xl">SUBTOTAL: {inr(subtotal)}</p>
              <Link href="/checkout" className="bg-ink text-bone px-8 py-4 text-xs tracking-widest2 font-bold hover:bg-wine transition">PROCEED TO CHECKOUT</Link>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
