"use client";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Minus, Plus, Trash2, X } from "lucide-react";
import { useEffect } from "react";
import { useCart } from "@/lib/cart";
import { inr } from "@/lib/products";
import { lockScroll, unlockScroll } from "@/lib/scroll";
import ToteVisual, { Mascot } from "./ToteVisual";

export default function CartDrawer() {
  const { lines, open, setOpen, setQty, remove, subtotal } = useCart();

  useEffect(() => {
    if (!open) return;
    lockScroll();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      unlockScroll();
    };
  }, [open, setOpen]);

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-[60] bg-ink/60 backdrop-blur-[2px]"
            aria-hidden
          />
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.38, ease: [0.76, 0, 0.24, 1] }}
            className="fixed right-0 top-0 z-[70] flex h-full w-full max-w-md flex-col bg-bone"
            role="dialog"
            aria-modal="true"
            aria-label="Shopping bag"
          >
            <div className="flex items-center justify-between border-b border-ink/10 p-5">
              <div>
                <p className="eyebrow text-oliveInk">Your bag</p>
                <h2 className="mt-1 font-display text-xl font-bold uppercase">
                  {lines.length} {lines.length === 1 ? "piece" : "pieces"}
                </h2>
              </div>
              <button onClick={() => setOpen(false)} aria-label="Close bag" className="p-2 transition hover:text-wine">
                <X size={20} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5">
              {lines.length === 0 && (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <Mascot mood="thinking" className="h-28 w-28 opacity-80" />
                  <p className="mt-6 font-display text-2xl uppercase">Nothing here yet.</p>
                  <p className="mt-2 max-w-[240px] text-sm text-smoke/70">Your imagination is still unfolded — start with a print.</p>
                  <Link
                    href="/shop"
                    onClick={() => setOpen(false)}
                    className="mt-6 inline-flex items-center gap-2 bg-ink px-6 py-3 text-xs tracking-widest2 text-bone transition hover:bg-wine"
                  >
                    EXPLORE THE DROP <ArrowRight size={14} />
                  </Link>
                </div>
              )}

              <ul className="space-y-5">
                <AnimatePresence initial={false}>
                  {lines.map((l) => (
                    <motion.li
                      key={l.product.slug + l.color}
                      layout
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, x: 40 }}
                      className="flex gap-4 border-b border-ink/10 pb-5"
                    >
                      <div className="grid h-24 w-20 shrink-0 place-items-center bg-[#E9E4D8] p-2">
                        <ToteVisual print={l.product.print} accent={l.product.accent} color={l.color} className="h-full" />
                      </div>
                      <div className="flex-1">
                        <p className="font-display text-sm font-bold uppercase leading-tight">{l.product.name}</p>
                        <p className="mt-1 text-xs text-smoke/70">
                          Colour: {l.color} · {inr(l.product.price)} each
                        </p>
                        <div className="mt-3 flex items-center gap-3">
                          <div className="flex items-center border border-ink/20">
                            <button aria-label={`Decrease quantity of ${l.product.name}`} onClick={() => setQty(l.product.slug, l.color, l.qty - 1)} className="p-1.5 hover:bg-ink hover:text-bone">
                              <Minus size={14} />
                            </button>
                            <span className="w-8 text-center text-sm">{l.qty}</span>
                            <button aria-label={`Increase quantity of ${l.product.name}`} onClick={() => setQty(l.product.slug, l.color, l.qty + 1)} className="p-1.5 hover:bg-ink hover:text-bone">
                              <Plus size={14} />
                            </button>
                          </div>
                          <button aria-label={`Remove ${l.product.name}`} onClick={() => remove(l.product.slug, l.color)} className="text-smoke/60 transition hover:text-wine">
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </div>
                      <p className="font-display font-bold">{inr(l.product.price * l.qty)}</p>
                    </motion.li>
                  ))}
                </AnimatePresence>
              </ul>
            </div>

            {lines.length > 0 && (
              <div className="space-y-3 border-t border-ink/10 p-5">
                <div className="flex justify-between font-display font-bold">
                  <span>SUBTOTAL</span>
                  <span>{inr(subtotal)}</span>
                </div>
                <p className="text-xs text-smoke/70">Shipping &amp; taxes calculated at checkout.</p>
                <Link href="/checkout" onClick={() => setOpen(false)} className="block bg-ink py-4 text-center text-xs tracking-widest2 text-bone transition hover:bg-wine">
                  PROCEED TO CHECKOUT
                </Link>
                <Link href="/cart" onClick={() => setOpen(false)} className="block border border-ink py-3 text-center text-xs tracking-widest2 transition hover:bg-ink hover:text-bone">
                  VIEW FULL BAG
                </Link>
                <p className="pt-1 text-center text-[11px] text-smoke/60">Payments are not connected yet — no card will be charged.</p>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
