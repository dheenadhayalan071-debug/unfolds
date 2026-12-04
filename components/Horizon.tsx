"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { ArrowRight } from "lucide-react";
import { useReducedMotion } from "framer-motion";

export type HorizonItem = {
  src: string;
  alt: string;
  title: string;
  note: string;
  index: string;
};

/**
 * Pinned horizontal gallery. The page locks to this section while the track
 * travels sideways — the "wow" moment of the site.
 *
 * Falls back cleanly: on touch and reduced-motion it is a normal horizontally
 * scrollable rail, and the vertical page never gets pinned.
 */
export default function Horizon({ items }: { items: HorizonItem[] }) {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce) return;
    const sectionEl = section.current;
    const trackEl = track.current;
    if (!sectionEl || !trackEl) return;

    let ctx: { revert: () => void } | null = null;
    let cancelled = false;

    (async () => {
      const gsapMod = await import("gsap");
      const stMod = await import("gsap/ScrollTrigger");
      if (cancelled) return;
      const gsap = gsapMod.gsap ?? gsapMod.default;
      const ScrollTrigger = stMod.ScrollTrigger ?? stMod.default;
      gsap.registerPlugin(ScrollTrigger);

      const mq = window.matchMedia("(min-width: 768px)");
      const build = () => {
        ctx?.revert();
        ctx = null;
        if (!mq.matches) return;
        ctx = gsap.context(() => {
          const distance = () => Math.max(0, trackEl.scrollWidth - window.innerWidth + 48);
          gsap.to(trackEl, {
            x: () => -distance(),
            ease: "none",
            scrollTrigger: {
              trigger: sectionEl,
              start: "top top",
              end: () => `+=${distance()}`,
              scrub: 0.6,
              pin: true,
              anticipatePin: 1,
              invalidateOnRefresh: true,
            },
          });
        }, sectionEl);
      };

      build();
      mq.addEventListener("change", build);
      ScrollTrigger.refresh();
      (sectionEl as HTMLElement & { __cleanup?: () => void }).__cleanup = () => mq.removeEventListener("change", build);
    })();

    return () => {
      cancelled = true;
      const el = sectionEl as HTMLElement & { __cleanup?: () => void };
      el.__cleanup?.();
      ctx?.revert();
    };
  }, [reduce]);

  return (
    <section
      ref={section}
      className="relative overflow-hidden bg-ink text-bone"
      aria-labelledby="horizon-title"
    >
      <div className="flex flex-col justify-center py-16 md:min-h-[100svh] md:py-0">
        <div className="mx-auto flex w-full max-w-7xl items-end justify-between gap-6 px-5 md:px-8">
          <div>
            <p className="eyebrow text-sand">The campaign index</p>
            <h2 id="horizon-title" className="display-xl mt-3 text-4xl md:text-6xl">
              EVERY FRAME
              <br />
              <span className="outline-text">UNFOLDS.</span>
            </h2>
          </div>
          <p className="hidden max-w-[220px] text-right text-xs leading-relaxed text-bone/55 md:block">
            Scroll to travel sideways through the campaign — print detail, streets, canvas.
          </p>
        </div>

        <div className="no-scrollbar mt-8 w-full snap-x snap-mandatory overflow-x-auto pb-4 md:mt-12 md:snap-none md:overflow-visible">
          <div
            ref={track}
            className="flex w-max gap-3 px-5 will-change-transform md:gap-6 md:pl-[max(2rem,calc((100vw-80rem)/2+2rem))] md:pr-24"
          >
            {items.map((item) => (
              <figure
                key={item.title}
                className="group relative w-[84vw] shrink-0 snap-start sm:w-[54vw] md:w-[38vw] lg:w-[30vw]"
                data-cursor="FRAME"
              >
                <div className="relative aspect-[3/2] overflow-hidden bg-smoke sm:aspect-[4/5]">
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 640px) 84vw, (max-width: 768px) 54vw, 38vw"
                    className="object-cover opacity-90 transition duration-[900ms] group-hover:scale-[1.04] group-hover:opacity-100"
                  />
                  <span className="absolute left-3 top-3 text-[10px] tracking-[0.3em] text-bone/80">{item.index}</span>
                </div>
                <figcaption className="mt-4 flex items-start justify-between gap-4 border-t border-bone/20 pt-3">
                  <div>
                    <p className="font-display text-sm font-bold uppercase tracking-wide">{item.title}</p>
                    <p className="mt-1 text-xs text-bone/55">{item.note}</p>
                  </div>
                  <ArrowRight size={16} className="mt-1 text-bone/40 transition group-hover:translate-x-1 group-hover:text-bone" />
                </figcaption>
              </figure>
            ))}
            <div className="flex w-24 shrink-0 items-center pb-6 md:w-40 md:items-end md:pb-16">
              <p className="text-[10px] uppercase leading-relaxed tracking-[0.3em] text-bone/40 md:hidden">Swipe →</p>
              <p className="hidden text-[10px] uppercase leading-relaxed tracking-[0.3em] text-bone/40 md:block">
                End of
                <br />
                the reel
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
