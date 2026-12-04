"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { Product } from "@/lib/products";
import ToteVisual from "./ToteVisual";
import { lockScroll, unlockScroll } from "@/lib/scroll";

const VIEWS = [
  { label: "Front", caption: "Front print" },
  { label: "Back", caption: "Clean back — no print" },
  { label: "Print", caption: "Print close-up" },
  { label: "Lifestyle", caption: "Campaign still" },
] as const;

/**
 * Product media stage: four views, pointer-tracked zoom on the print, and a
 * full-screen viewer. Every control is a real button so it works by keyboard.
 */
export default function ProductGallery({ product, color }: { product: Product; color: string }) {
  const [view, setView] = useState(0);
  const [zoom, setZoom] = useState<{ x: number; y: number } | null>(null);
  const [lightbox, setLightbox] = useState(false);
  const soldOut = product.availability === "sold-out";

  const step = useCallback((dir: number) => setView((v) => (v + dir + VIEWS.length) % VIEWS.length), []);

  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(false);
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    document.addEventListener("keydown", onKey);
    lockScroll();
    return () => {
      document.removeEventListener("keydown", onKey);
      unlockScroll();
    };
  }, [lightbox, step]);

  const stage = (large = false) => (
    <div
      className={`relative grid place-items-center overflow-hidden bg-[#E9E4D8] ${large ? "h-full w-full" : "aspect-[4/5] p-10"}`}
      onPointerMove={(e) => {
        if (view !== 2 || !window.matchMedia("(hover: hover)").matches) return;
        const r = e.currentTarget.getBoundingClientRect();
        setZoom({ x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 });
      }}
      onPointerLeave={() => setZoom(null)}
    >
      {soldOut && !large && (
        <span className="absolute inset-0 z-10 grid place-items-center bg-bone/55">
          <span className="border border-ink bg-bone px-4 py-2 text-xs tracking-widest2">SOLD OUT</span>
        </span>
      )}

      <AnimatePresence mode="wait">
        <motion.div
          key={view}
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1.01 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 grid place-items-center p-10"
        >
          {view === 3 ? (
            <Image
              src="/images/campaign-02.jpg"
              alt={`Campaign still for ${product.name}`}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          ) : (
            <div
              className="grid h-full w-full place-items-center"
              style={
                view === 2
                  ? {
                      transform: zoom ? "scale(1.85)" : "scale(1.35)",
                      transformOrigin: zoom ? `${zoom.x}% ${zoom.y}%` : "center",
                      transition: "transform .45s cubic-bezier(.22,1,.36,1)",
                    }
                  : undefined
              }
            >
              <ToteVisual
                print={product.print}
                accent={product.accent}
                color={color}
                blank={view === 1}
                className="h-full w-auto drop-shadow-2xl"
              />
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      {!large && (
        <>
          <span className="absolute bottom-4 left-4 z-20 bg-bone/85 px-2 py-1 text-[10px] uppercase tracking-[0.22em]">
            {VIEWS[view].label} — {VIEWS[view].caption}
          </span>
          <button
            type="button"
            onClick={() => setLightbox(true)}
            aria-label="View image full screen"
            className="absolute bottom-4 right-4 z-20 flex items-center gap-2 bg-ink px-3 py-2 text-[10px] uppercase tracking-[0.22em] text-bone hover:bg-wine"
          >
            <Expand size={13} /> Expand
          </button>
          {view === 2 && (
            <span className="absolute right-4 top-4 z-20 hidden bg-ink/80 px-2 py-1 text-[10px] uppercase tracking-[0.22em] text-bone md:block">
              Move to inspect
            </span>
          )}
        </>
      )}
    </div>
  );

  return (
    <div>
      <div
        className="group relative"
        data-cursor={view === 3 ? "PLAY" : "ZOOM"}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") step(1);
          if (e.key === "ArrowLeft") step(-1);
        }}
        tabIndex={0}
        role="group"
        aria-label={`${product.name} media viewer`}
      >
        {stage()}
        <div className="pointer-events-none absolute inset-x-0 top-0 flex justify-between p-4">
          <button
            type="button"
            onClick={() => step(-1)}
            aria-label="Previous view"
            className="pointer-events-auto grid h-9 w-9 place-items-center bg-bone/80 text-ink transition hover:bg-ink hover:text-bone"
          >
            <ChevronLeft size={16} />
          </button>
          <button
            type="button"
            onClick={() => step(1)}
            aria-label="Next view"
            className="pointer-events-auto grid h-9 w-9 place-items-center bg-bone/80 text-ink transition hover:bg-ink hover:text-bone"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>

      <div className="mt-3 grid grid-cols-4 gap-2" role="tablist" aria-label="Product views">
        {VIEWS.map((v, i) => (
          <button
            key={v.label}
            role="tab"
            aria-selected={view === i}
            onClick={() => setView(i)}
            className={`relative border px-2 py-3 text-[10px] uppercase tracking-[0.18em] transition ${
              view === i ? "border-ink bg-ink text-bone" : "border-ink/20 hover:border-ink"
            }`}
          >
            {v.label}
            <span className={`absolute inset-x-2 bottom-1 h-px ${view === i ? "bg-bone/50" : "bg-ink/15"}`} />
          </button>
        ))}
      </div>

      <AnimatePresence>
        {lightbox && (
          <motion.div
            className="fixed inset-0 z-[88] grid place-items-center bg-ink/95 p-5"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-label={`${product.name} full screen`}
          >
            <button
              type="button"
              onClick={() => setLightbox(false)}
              aria-label="Close full screen"
              className="absolute right-5 top-5 grid h-10 w-10 place-items-center border border-bone/40 text-bone hover:bg-bone hover:text-ink"
            >
              <X size={18} />
            </button>
            <div className="h-[78vh] w-full max-w-4xl">{stage(true)}</div>
            <div className="mt-4 flex items-center gap-4 text-bone">
              <button type="button" onClick={() => step(-1)} aria-label="Previous view" className="grid h-10 w-10 place-items-center border border-bone/40 hover:bg-bone hover:text-ink">
                <ChevronLeft size={18} />
              </button>
              <p className="text-[11px] uppercase tracking-[0.25em]">
                {VIEWS[view].label} · {view + 1}/{VIEWS.length}
              </p>
              <button type="button" onClick={() => step(1)} aria-label="Next view" className="grid h-10 w-10 place-items-center border border-bone/40 hover:bg-bone hover:text-ink">
                <ChevronRight size={18} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
