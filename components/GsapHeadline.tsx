"use client";
import { useEffect, useRef } from "react";

// Scroll-triggered word reveal with GSAP + ScrollTrigger.
// GSAP is imported dynamically so it never blocks first paint.
export default function GsapHeadline({ text, className = "" }: { text: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let ctx: { revert: () => void } | undefined;
    let cancelled = false;
    Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(([{ gsap }, { ScrollTrigger }]) => {
      if (cancelled || !ref.current) return;
      gsap.registerPlugin(ScrollTrigger);
      const words = ref.current.querySelectorAll("[data-word]");
      ctx = gsap.context(() => {
        gsap.fromTo(words, { yPercent: 110, opacity: 0 }, {
          yPercent: 0, opacity: 1, stagger: 0.08, duration: 0.9, ease: "power3.out",
          scrollTrigger: { trigger: ref.current, start: "top 85%", once: true },
        });
      }, ref);
    }).catch(() => {});
    return () => { cancelled = true; ctx?.revert(); };
  }, []);
  return (
    <span ref={ref} className={`block ${className}`} aria-label={text}>
      {text.split(" ").map((w, i) => (
        <span key={i} className="inline-block overflow-hidden align-bottom pb-1">
          <span data-word aria-hidden="true" className="inline-block">{w}&nbsp;</span>
        </span>
      ))}
    </span>
  );
}
