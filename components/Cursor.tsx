"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Trailing cursor ring with contextual labels ("VIEW", "DRAG", "PLAY").
 * Desktop pointers only, never with reduced motion, and never replaces the
 * native cursor — it sits alongside it so nothing becomes harder to click.
 */
export default function Cursor() {
  const ring = useRef<HTMLDivElement>(null);
  const dot = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [label, setLabel] = useState("");

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const decide = () => setEnabled(fine.matches && !reduce.matches && window.innerWidth >= 1024);
    decide();
    fine.addEventListener("change", decide);
    reduce.addEventListener("change", decide);
    return () => {
      fine.removeEventListener("change", decide);
      reduce.removeEventListener("change", decide);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;
    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;
    let rx = x;
    let ry = y;
    let raf = 0;
    let visible = false;

    const move = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      if (!visible) {
        visible = true;
        if (ring.current) ring.current.style.opacity = "1";
        if (dot.current) dot.current.style.opacity = "1";
      }
      const target = (e.target as HTMLElement | null)?.closest<HTMLElement>("[data-cursor]");
      setLabel(target?.dataset.cursor ?? "");
    };

    const hide = () => {
      visible = false;
      if (ring.current) ring.current.style.opacity = "0";
      if (dot.current) dot.current.style.opacity = "0";
    };

    const loop = () => {
      rx += (x - rx) * 0.16;
      ry += (y - ry) * 0.16;
      if (ring.current) ring.current.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%, -50%)`;
      if (dot.current) dot.current.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
      raf = requestAnimationFrame(loop);
    };

    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerleave", hide);
    raf = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerleave", hide);
      cancelAnimationFrame(raf);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[95] hidden lg:block">
      <div
        ref={ring}
        className={`absolute left-0 top-0 grid place-items-center rounded-full border border-ink/60 opacity-0 transition-[width,height,background-color,opacity] duration-200 ${
          label ? "h-20 w-20 border-transparent bg-wine text-bone" : "h-8 w-8 bg-transparent"
        }`}
      >
        {label && <span className="text-[9px] font-semibold uppercase tracking-[0.2em]">{label}</span>}
      </div>
      <div ref={dot} className="absolute left-0 top-0 h-1 w-1 rounded-full bg-ink opacity-0" />
    </div>
  );
}
