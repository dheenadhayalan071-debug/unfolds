"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Logo from "./Logo";

export default function IntroLoader() {
  const [show, setShow] = useState(false);
  const reduce = useReducedMotion();
  useEffect(() => {
    if (reduce) return;
    let seen = false;
    try { seen = sessionStorage.getItem("unfolds-intro") === "1"; } catch {}
    if (seen) return;
    setShow(true);
    const t = setTimeout(() => {
      setShow(false);
      try { sessionStorage.setItem("unfolds-intro", "1"); } catch {}
    }, 1400);
    return () => clearTimeout(t);
  }, [reduce]);
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 1 }} exit={{ opacity: 0, y: "-100%" }}
          transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[90] bg-ink grid place-items-center"
          aria-hidden
        >
          <div className="text-center">
            <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
              <Logo variant="full" className="h-40 md:h-48" priority />
            </motion.div>
            <motion.div initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 1.1, ease: "easeInOut" }} className="mt-6 h-px w-40 mx-auto origin-left bg-bone/40" />
            <p className="mt-4 text-[10px] tracking-widest2 text-bone/50">PRINTED TOTE BAGS · ORIGINAL ARTWORK</p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
