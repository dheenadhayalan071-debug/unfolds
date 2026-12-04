"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { COLLECTIONS } from "@/lib/products";

/**
 * The five worlds arranged on a 3D carousel. Each card orbits on the Y axis but
 * counter-rotates so it always faces the viewer — the ring turns, the artwork
 * stays readable. Drag, use the arrows, or let it drift on its own.
 *
 * Pure CSS transforms driven by one rAF loop, so it costs nothing when the
 * section is off screen and there is no canvas to fall back from.
 */

const WORLD_IMAGES = [
  "/images/character-art.jpg",
  "/images/campaign-02.jpg",
  "/images/studio-02.jpg",
  "/images/hero-02.jpg",
  "/images/tote-flatlay.jpg",
];

const STEP = 360 / COLLECTIONS.length;

export default function WorldOrbit() {
  const ringRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const reduce = useReducedMotion();

  const state = useRef({ angle: 0, v: 0, dragging: false, lastX: 0, visible: true, idle: 0 });

  useEffect(() => {
    let raf = 0;
    let prev = performance.now();

    const tick = (now: number) => {
      const s = state.current;
      const dt = Math.min(64, now - prev) / 16.67;
      prev = now;
      raf = requestAnimationFrame(tick);
      if (!s.visible) return;

      if (!s.dragging) {
        s.v *= 0.94;
        s.angle += s.v * dt;
        if (Math.abs(s.v) < 0.02 && !reduce) {
          s.idle += dt;
          if (s.idle > 40) s.angle -= 0.06 * dt; // slow drift
        } else {
          s.idle = 0;
        }
      }

      if (ringRef.current) ringRef.current.style.transform = `translateZ(var(--orbit-z)) rotateY(${s.angle.toFixed(2)}deg)`;
      const angle = s.angle;
      cardRefs.current.forEach((card, i) => {
        if (!card) return;
        const a = i * STEP;
        card.style.transform = `rotateY(${(a + angle).toFixed(2)}deg) translateZ(var(--orbit-r)) rotateY(${(-(a + angle)).toFixed(2)}deg)`;
        // cards toward the back sit back in space
        const facing = Math.cos(((a + angle) * Math.PI) / 180);
        card.style.opacity = String(0.42 + 0.58 * ((facing + 1) / 2));
      });
    };

    raf = requestAnimationFrame(tick);
    const io = new IntersectionObserver((entries) => {
      state.current.visible = entries[0]?.isIntersecting ?? true;
    }, { rootMargin: "160px" });
    if (ringRef.current) io.observe(ringRef.current);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, [reduce]);

  const start = (e: React.PointerEvent) => {
    (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
    const s = state.current;
    s.dragging = true;
    s.v = 0;
    s.lastX = e.clientX;
  };
  const move = (e: React.PointerEvent) => {
    const s = state.current;
    if (!s.dragging) return;
    const dx = e.clientX - s.lastX;
    s.lastX = e.clientX;
    s.angle += dx * 0.35;
    s.v = dx * 0.28;
  };
  const end = () => {
    state.current.dragging = false;
  };

  const nudge = (dir: number) => {
    state.current.v += dir * 3;
  };

  return (
    <div className="orbit">
      <div
        className="orbit__viewport"
        onPointerDown={start}
        onPointerMove={move}
        onPointerUp={end}
        onPointerCancel={end}
        onPointerLeave={end}
        role="region"
        aria-label="Collection worlds — drag to turn the carousel"
      >
        <div ref={ringRef} className="orbit__ring">
          {COLLECTIONS.map((c, i) => (
            <div
              key={c.slug}
              ref={(el) => {
                cardRefs.current[i] = el;
              }}
              className="orbit__card"
              style={{ transform: `rotateY(${i * STEP}deg) translateZ(var(--orbit-r)) rotateY(${-i * STEP}deg)` }}
            >
              <Link href={`/collections/${c.slug}`} className="orbit__link" data-cursor="WORLD">
                <span className="orbit__media">
                  <Image
                    src={WORLD_IMAGES[i % WORLD_IMAGES.length]}
                    alt=""
                    fill
                    sizes="(max-width: 768px) 46vw, 300px"
                    className="object-cover"
                  />
                  <span className="orbit__scrim" aria-hidden />
                </span>
                <span className="orbit__body">
                  <span className="orbit__index">0{i + 1}</span>
                  <span className="orbit__name">{c.name}</span>
                  <span className="orbit__note">{c.note}</span>
                  <span className="orbit__arrow" aria-hidden>
                    <ArrowUpRight size={13} />
                  </span>
                </span>
              </Link>
            </div>
          ))}
        </div>
      </div>

      <div className="orbit__controls">
        <button type="button" className="orbit__nav" onClick={() => nudge(-1)} aria-label="Previous world">
          <ArrowLeft size={15} />
        </button>
        <p className="orbit__counter">FIVE WORLDS · ONE CANVAS</p>
        <button type="button" className="orbit__nav" onClick={() => nudge(1)} aria-label="Next world">
          <ArrowRight size={15} />
        </button>
      </div>
    </div>
  );
}
