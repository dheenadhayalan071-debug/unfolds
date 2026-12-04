"use client";

import { useEffect } from "react";
import { registerLenis } from "@/lib/scroll";

/**
 * Lenis smooth scroll. Mounted once in the root layout.
 * Skipped entirely for reduced-motion users and touch devices, where native
 * inertial scrolling is already better than anything we'd add.
 */
export default function SmoothScroll() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const touch = window.matchMedia("(hover: none)");
    let instance: import("lenis").default | null = null;
    let frame = 0;
    let cancelled = false;

    const start = async () => {
      if (reduce.matches || touch.matches) return;
      const { default: Lenis } = await import("lenis");
      if (cancelled) return;
      instance = new Lenis({
        duration: 1.15,
        lerp: 0.09,
        wheelMultiplier: 1,
        touchMultiplier: 1.6,
        smoothWheel: true,
        autoRaf: false,
      });
      registerLenis(instance as unknown as Parameters<typeof registerLenis>[0]);
      document.documentElement.classList.add("lenis", "lenis-smooth");
      const loop = (time: number) => {
        instance?.raf(time);
        frame = requestAnimationFrame(loop);
      };
      frame = requestAnimationFrame(loop);
    };

    const stop = () => {
      cancelAnimationFrame(frame);
      instance?.destroy();
      instance = null;
      registerLenis(null);
      document.documentElement.classList.remove("lenis", "lenis-smooth");
    };

    const onPref = () => {
      stop();
      if (!reduce.matches && !touch.matches) start();
    };

    start();
    reduce.addEventListener("change", onPref);
    touch.addEventListener("change", onPref);
    return () => {
      cancelled = true;
      reduce.removeEventListener("change", onPref);
      touch.removeEventListener("change", onPref);
      stop();
    };
  }, []);

  return null;
}
