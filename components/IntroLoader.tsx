"use client";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Logo from "./Logo";

/** Branded first-load curtain with a percentage counter. Once per session. */
export default function IntroLoader() {
  const [show, setShow] = useState(false);
  const [count, setCount] = useState(0);
  const reduce = useReducedMotion();
  const timers = useRef<number[]>([]);

  useEffect(() => {
    if (reduce) return;
    let seen = false;
    try {
      seen = sessionStorage.getItem("unfolds-intro") === "1";
    } catch {
      /* storage blocked — just show it */
    }
    if (seen) return;
    setShow(true);
    const started = performance.now();
    const tick = () => {
      const progress = Math.min(1, (performance.now() - started) / 1150);
      setCount(Math.round(progress * 100));
      if (progress < 1) timers.current.push(window.setTimeout(tick, 40));
    };
    tick();
    timers.current.push(
      window.setTimeout(() => {
        setShow(false);
        try {
          sessionStorage.setItem("unfolds-intro", "1");
        } catch {
          /* ignore */
        }
      }, 1650),
    );
    return () => timers.current.forEach(window.clearTimeout);
  }, [reduce]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ y: "-100%" }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          className="grain fixed inset-0 z-[90] grid place-items-center bg-ink"
          aria-hidden
        >
          <div className="relative text-center">
            <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }}>
              <Logo variant="full" className="h-40 md:h-48" priority />
            </motion.div>
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
              className="mx-auto mt-7 h-px w-40 origin-left bg-bone/40"
            />
            <div className="mt-4 flex items-center justify-between text-[10px] uppercase tracking-[0.3em] text-bone/50">
              <span>Printed tote bags</span>
              <span className="font-display text-bone/80">{String(count).padStart(3, "0")}</span>
            </div>
          </div>
          <p className="absolute bottom-8 left-1/2 -translate-x-1/2 text-[9px] uppercase tracking-[0.4em] text-bone/30">
            Original artwork · Made in small batches
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
