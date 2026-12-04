"use client";

import ParallaxImage from "@/components/ParallaxImage";
import SplitText from "@/components/SplitText";
import Reveal from "@/components/Reveal";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const PLATES = [
  {
    src: "/images/hero-02.jpg",
    alt: "Campaign still — printed tote in the city at dusk",
    caption: "Plate I",
    note: "The sun-spiral print, after dark.",
    ratio: "aspect-[3/4]",
  },
  {
    src: "/images/campaign-02.jpg",
    alt: "Two people carrying printed canvas totes",
    caption: "Plate II",
    note: "Canvas in motion, on the street.",
    ratio: "aspect-[4/3]",
  },
  {
    src: "/images/tote-flatlay.jpg",
    alt: "Flat-lay of a printed tote bag showing the print surface",
    caption: "Plate III",
    note: "The weave, up close.",
    ratio: "aspect-[4/5]",
  },
];

export default function Lookbook() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const drift = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -70]);

  return (
    <section ref={ref} className="relative bg-bone py-24 md:py-36" aria-labelledby="lookbook-title">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="flex items-end justify-between gap-6 border-b border-ink/12 pb-6">
          <div>
            <p className="eyebrow text-oliveInk">The lookbook</p>
            <SplitText text="WORN IN" as="h2" className="display-xl mt-3 text-4xl md:text-6xl" />
            <SplitText text="THE WILD." as="h2" className="display-xl text-4xl outline-ink md:text-6xl" />
          </div>
          <p className="hidden max-w-[230px] text-right text-xs leading-relaxed text-smoke/60 md:block">
            Campaign photography for the first drop — three plates, shot on location between studio and street.
          </p>
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-[1.15fr_0.85fr] md:gap-12">
          <div className="grid gap-6">
            <Reveal>
              <figure>
                <ParallaxImage
                  src={PLATES[0].src}
                  alt={PLATES[0].alt}
                  sizes="(max-width: 768px) 100vw, 55vw"
                  wrapperClassName={PLATES[0].ratio}
                  strength={40}
                />
                <figcaption className="mt-3 flex items-baseline justify-between border-t border-ink/12 pt-3 text-[10px] uppercase tracking-[0.25em] text-smoke/60">
                  <span>{PLATES[0].caption}</span>
                  <span>{PLATES[0].note}</span>
                </figcaption>
              </figure>
            </Reveal>

            <Reveal delay={0.08}>
              <figure className="md:ml-[18%]">
                <ParallaxImage
                  src={PLATES[2].src}
                  alt={PLATES[2].alt}
                  sizes="(max-width: 768px) 100vw, 45vw"
                  wrapperClassName={PLATES[2].ratio}
                  strength={30}
                />
                <figcaption className="mt-3 flex items-baseline justify-between border-t border-ink/12 pt-3 text-[10px] uppercase tracking-[0.25em] text-smoke/60">
                  <span>{PLATES[2].caption}</span>
                  <span>{PLATES[2].note}</span>
                </figcaption>
              </figure>
            </Reveal>
          </div>

          <div className="md:sticky md:top-24 md:self-start">
            <motion.figure style={{ y: drift }}>
              <ParallaxImage
                src={PLATES[1].src}
                alt={PLATES[1].alt}
                sizes="(max-width: 768px) 100vw, 40vw"
                wrapperClassName="aspect-[4/5]"
                strength={24}
              />
              <figcaption className="mt-3 flex items-baseline justify-between border-t border-ink/12 pt-3 text-[10px] uppercase tracking-[0.25em] text-smoke/60">
                <span>{PLATES[1].caption}</span>
                <span>{PLATES[1].note}</span>
              </figcaption>
            </motion.figure>

            <Reveal delay={0.1}>
              <blockquote className="mt-10 border-l-2 border-wine pl-5 font-serif text-xl italic leading-snug text-smoke md:text-2xl">
                “An ordinary object, carrying something that is entirely yours.”
                <footer className="mt-3 font-body text-[10px] not-italic uppercase tracking-[0.25em] text-smoke/50">
                  — The UNFOLDS studio
                </footer>
              </blockquote>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
