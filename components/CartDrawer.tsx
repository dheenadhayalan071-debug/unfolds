"use client";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus, Trash2, X } from "lucide-react";
import { useEffect } from "react";
import { useCart } from "@/lib/cart";
import { inr } from "@/lib/products";
import ToteVisual from "./ToteVisual";

export default function CartDrawer() {
  const { lines, open, setOpen, setQty, remove, subtotal } = useCart();
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = prev; };
  }, [open, setOpen]);
  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(false)} className="fixed inset-0 z-[60] bg-ink/60" aria-hidden />
          <motion.aside
            initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} transition={{ type: "tween", duration: 0.3 }}
            className="fixed right-0 top-0 z-[70] h-full w-full max-w-md bg-bone flex flex-col" role="dialog" aria-modal="true" aria-label="Shopping bag"
          >
            <div className="flex items-center justify-between p-5 border-b border-ink/10">
              <h2 className="font-display font-bold uppercase">Your bag ({lines.length})</h2>
              <button onClick={() => setOpen(false)} aria-label="Close bag" className="p-2 hover:text-wine"><X size={20} /></button>
            </div>
            <div className="flex-1 overflow-y-auto p-5 space-y-5">
              {lines.length === 0 && (
                <div className="text-center py-16">
                  <p className="font-display text-2xl uppercase">Nothing here yet.</p>
                  <p className="text-sm text-smoke/70 mt-2">Your imagination is still unfolded.</p>
                  <Link href="/shop" onClick={() => setOpen(false)} className="inline-block mt-6 bg-ink text-bone px-6 py-3 text-xs tracking-widest2">EXPLORE THE DROP</Link>
                </div>
              )}
              {lines.map((l) => (
                <div key={l.product.slug + l.color} className="flex gap-4 border-b border-ink/10 pb-5">
                  <div className="w-20 h-24 bg-[#E9E4D8] grid place-items-center shrink-0 p-2">
                    <ToteVisual print={l.product.print} accent={l.product.accent} color={l.color} className="h-full" />
                  </div>
                  <div className="flex-1">
                    <p className="font-display font-bold text-sm uppercase">{l.product.name}</p>
                    <p className="text-xs text-smoke/70 mt-1">Colour: {l.color}</p>
                    <div className="mt-3 flex items-center gap-3">
                      <div className="flex items-center border border-ink/20">
                        <button aria-label="Decrease quantity" onClick={() => setQty(l.product.slug, l.color, l.qty - 1)} className="p-1.5"><Minus size={14} /></button>
                        <span className="w-8 text-center text-sm">{l.qty}</span>
                        <button aria-label="Increase quantity" onClick={() => setQty(l.product.slug, l.color, l.qty + 1)} className="p-1.5"><Plus size={14} /></button>
                      </div>
                      <button aria-label="Remove item" onClick={() => remove(l.product.slug, l.color)} className="text-smoke/60 hover:text-wine"><Trash2 size={16} /></button>
                    </div>
                  </div>
                  <p className="font-display font-bold">{inr(l.product.price * l.qty)}</p>
                </div>
              ))}
            </div>
            {lines.length > 0 && (
              <div className="p-5 border-t border-ink/10 space-y-3">
                <div className="flex justify-between font-display font-bold"><span>SUBTOTAL</span><span>{inr(subtotal)}</span></div>
                <p className="text-xs text-smoke/70">Shipping & taxes calculated at checkout.</p>
                <Link href="/checkout" onClick={() => setOpen(false)} className="block text-center bg-ink text-bone py-4 text-xs tracking-widest2 hover:bg-wine transition">PROCEED TO CHECKOUT</Link>
                <Link href="/cart" onClick={() => setOpen(false)} className="block text-center border border-ink py-3 text-xs tracking-widest2">VIEW FULL BAG</Link>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
