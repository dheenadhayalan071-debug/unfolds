"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { Product, inr } from "@/lib/products";

/**
 * Mobile purchase bar. Slides in once the main add-to-bag button has scrolled
 * away, so the price and the action are never more than a thumb away.
 */
export default function StickyBuyBar({ product, onAdd }: { product: Product; onAdd: () => void }) {
  const [show, setShow] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    const onScroll = () => {
      const cta = document.getElementById("buy-cta");
      const passed = cta ? cta.getBoundingClientRect().bottom < 80 : window.scrollY > 800;
      setShow(passed);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const soldOut = product.availability === "sold-out";

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={reduce ? false : { y: 80 }}
          animate={{ y: 0 }}
          exit={{ y: 80 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-x-0 bottom-0 z-[45] border-t border-ink/15 bg-bone/95 px-4 py-3 backdrop-blur lg:hidden"
        >
          <div className="flex items-center justify-between gap-4">
            <div className="min-w-0">
              <p className="truncate font-display text-xs font-bold uppercase">{product.name}</p>
              <p className="text-sm">{inr(product.price)}</p>
            </div>
            <button
              type="button"
              onClick={onAdd}
              disabled={soldOut}
              className="shrink-0 bg-ink px-5 py-3 text-[11px] font-bold uppercase tracking-[0.2em] text-bone disabled:opacity-40"
            >
              {soldOut ? "Sold out" : "Add to bag"}
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
