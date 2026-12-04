"use client";

import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import { useReducedMotion } from "framer-motion";
import { RotateCcw } from "lucide-react";
import type { Product } from "@/lib/products";
import { TotePrint } from "./ToteVisual";

/**
 * A real CSS-3D canvas tote: five planes (front, back, two gussets, base shadow)
 * assembled in a preserve-3d scene. Drag it to spin, let go to coast, or use the
 * presets. Everything is DOM + transforms, so it stays crisp, accessible and
 * cheap — no WebGL context, no model download.
 *
 * Under prefers-reduced-motion it holds still until the visitor drags it.
 */

const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));

export default function Tote3D({
  product,
  className = "",
  compact = false,
}: {
  product: Product;
  className?: string;
  compact?: boolean;
}) {
  const color = product.colors[0] ?? "Natural";
  const dark = color === "Black";
  const palette = {
    "--canvas": dark ? "#2A2A2A" : color === "Sand" ? "#DCCFB8" : "#EFE9DC",
    "--seam": dark ? "#4B4A45" : color === "Sand" ? "#BFAD8F" : "#C9BCA6",
    "--mark": dark ? "#B7A895" : "#8C7E66",
  } as CSSProperties;

  const bagRef = useRef<HTMLDivElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [dragging, setDragging] = useState(false);

  const state = useRef({
    ry: -24,
    rx: -6,
    vy: 0,
    vx: 0,
    target: null as number | null,
    dragging: false,
    lastX: 0,
    lastY: 0,
    idle: 0,
    visible: true,
  });

  /* one rAF loop drives the bag — no React renders mid-spin */
  useEffect(() => {
    const bag = bagRef.current;
    if (!bag) return;
    let raf = 0;
    let prev = performance.now();

    const paint = () => {
      bag.style.transform = `rotateX(${state.current.rx.toFixed(2)}deg) rotateY(${state.current.ry.toFixed(2)}deg)`;
    };

    const tick = (now: number) => {
      const s = state.current;
      const dt = Math.min(64, now - prev) / 16.67;
      prev = now;
      raf = requestAnimationFrame(tick);
      if (!s.visible) return;

      if (s.target !== null) {
        // ease toward a preset face, shortest way round
        const delta = ((s.target - s.ry + 540) % 360) - 180;
        s.ry += delta * 0.12 * dt;
        s.rx += (-6 - s.rx) * 0.08 * dt;
        if (Math.abs(delta) < 0.4) {
          s.ry = s.target;
          s.target = null;
        }
      } else if (!s.dragging) {
        s.vy *= 0.94;
        s.ry += s.vy * dt;
        s.rx += (s.vx - 0) * dt;
        s.vx *= 0.9;
        s.rx = clamp(s.rx, -22, 22);
        if (Math.abs(s.vy) < 0.02 && !reduce) {
          s.idle += dt;
          if (s.idle > 45) s.ry += 0.14 * dt; // gentle turntable once it settles
        } else {
          s.idle = 0;
        }
      }
      paint();
    };

    raf = requestAnimationFrame(tick);

    const io = new IntersectionObserver(
      (entries) => {
        state.current.visible = entries[0]?.isIntersecting ?? true;
      },
      { rootMargin: "120px" }
    );
    if (wrapRef.current) io.observe(wrapRef.current);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, [reduce]);

  const onPointerDown = (e: React.PointerEvent) => {
    (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
    const s = state.current;
    s.dragging = true;
    s.target = null;
    s.vy = 0;
    s.vx = 0;
    s.lastX = e.clientX;
    s.lastY = e.clientY;
    setDragging(true);
  };

  const onPointerMove = (e: React.PointerEvent) => {
    const s = state.current;
    if (!s.dragging) return;
    const dx = e.clientX - s.lastX;
    const dy = e.clientY - s.lastY;
    s.lastX = e.clientX;
    s.lastY = e.clientY;
    s.ry += dx * 0.55;
    s.rx = clamp(s.rx - dy * 0.25, -22, 22);
    s.vy = dx * 0.35;
    s.vx = -dy * 0.12;
  };

  const endDrag = () => {
    state.current.dragging = false;
    setDragging(false);
  };

  const face = (deg: number) => {
    const s = state.current;
    s.target = s.ry + (((deg - s.ry + 540) % 360) - 180);
  };

  const spin = () => {
    const s = state.current;
    s.target = s.ry + 360;
  };

  return (
    <div ref={wrapRef} style={palette} className={`tote3d ${compact ? "tote3d--compact" : ""} ${dark ? "is-dark" : ""} ${className}`}>
      <div
        className={`tote3d__stage ${dragging ? "is-dragging" : ""}`}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onPointerLeave={endDrag}
        role="group"
        aria-label={`${product.name} — 3D tote. Drag to rotate, or use the face buttons below.`}
      >
        <div className="tote3d__floor" aria-hidden="true" />
        <div ref={bagRef} className="tote3d__bag">
          <div className="tote3d__face tote3d__face--front">
            <div className="tote3d__print">
              <TotePrint print={product.print} accent={product.accent} className="h-full w-full" />
            </div>
            <span className="tote3d__mark">UNFOLDS</span>
          </div>

          <div className="tote3d__face tote3d__face--back">
            <span className="tote3d__mark tote3d__mark--back">UNFOLDS</span>
            <span className="tote3d__stitch" aria-hidden="true" />
          </div>

          <div className="tote3d__side tote3d__side--left" aria-hidden="true" />
          <div className="tote3d__side tote3d__side--right" aria-hidden="true" />

          <div className="tote3d__handle tote3d__handle--front" aria-hidden="true" />
          <div className="tote3d__handle tote3d__handle--back" aria-hidden="true" />
        </div>
      </div>

      <div className="tote3d__controls">
        <button type="button" onClick={() => face(0)} className="tote3d__btn">
          FRONT
        </button>
        <button type="button" onClick={() => face(180)} className="tote3d__btn">
          BACK
        </button>
        <button type="button" onClick={spin} className="tote3d__btn">
          <RotateCcw size={12} /> SPIN
        </button>
      </div>
      <p className="tote3d__hint">Drag to turn · tap a face to snap</p>
    </div>
  );
}
