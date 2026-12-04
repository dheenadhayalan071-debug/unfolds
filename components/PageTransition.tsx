"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

/**
 * Cinematic route change: a full-height ink panel with the wordmark sweeps up
 * over the outgoing page, then off the top of the incoming one. Pointer
 * events pass straight through so it can never block a click.
 */
export default function PageTransition() {
  const pathname = usePathname();
  const reduce = useReducedMotion();
  const [active, setActive] = useState(false);
  const first = useRef(true);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    if (reduce) return;
    setActive(true);
    const timer = window.setTimeout(() => setActive(false), 520);
    return () => window.clearTimeout(timer);
  }, [pathname, reduce]);

  return (
    <AnimatePresence>
      {active && (
        <motion.div
          key={pathname}
          aria-hidden
          className="pointer-events-none fixed inset-0 z-[92] grid place-items-center bg-ink"
          initial={{ y: "100%" }}
          animate={{ y: "0%" }}
          exit={{ y: "-100%" }}
          transition={{ duration: 0.36, ease: [0.76, 0, 0.24, 1] }}
        >
          <span className="display-xl text-[13px] tracking-[0.55em] text-bone/80">UNFOLDS</span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
