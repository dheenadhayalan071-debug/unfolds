"use client";

import Link from "next/link";
import Image from "next/image";
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowDown, ArrowRight, Play } from "lucide-react";
import AmbientVideo from "@/components/AmbientVideo";
import Magnetic from "@/components/Magnetic";
import { BRAND } from "@/lib/brand";
import { scrollToTarget } from "@/lib/scroll";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "18%"]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, reduce ? 1 : 0]);

  /* pointer depth: the whole hero leans a couple of degrees toward the cursor,
     and the headline sits forward of the film on its own Z plane */
  const pX = useMotionValue(0);
  const pY = useMotionValue(0);
  const sX = useSpring(pX, { stiffness: 55, damping: 18, mass: 0.6 });
  const sY = useSpring(pY, { stiffness: 55, damping: 18, mass: 0.6 });
  const tiltY = useTransform(sX, [-1, 1], [-3.2, 3.2]);
  const tiltX = useTransform(sY, [-1, 1], [2.4, -2.4]);

  const onPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (reduce || e.pointerType === "touch") return;
    const rect = e.currentTarget.getBoundingClientRect();
    pX.set(((e.clientX - rect.left) / rect.width - 0.5) * 2);
    pY.set(((e.clientY - rect.top) / rect.height - 0.5) * 2);
  };
  const onPointerLeave = () => {
    pX.set(0);
    pY.set(0);
  };

  return (
    <section
      ref={ref}
      data-hero-dark
      className="grain relative min-h-[100svh] overflow-hidden bg-ink text-bone"
      aria-label="Campaign hero"
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
    >
      <motion.div style={{ y }} className="absolute inset-0">
        <AmbientVideo src={BRAND.heroVideo} poster={BRAND.heroPoster} priority imageClassName="opacity-75" />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/80 via-ink/20 to-ink/90" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_30%,rgba(217,105,41,0.14),transparent_60%)]" />
      </motion.div>

      {/* frame marks */}
      <div className="pointer-events-none absolute inset-x-5 top-20 hidden justify-between text-[10px] uppercase tracking-[0.3em] text-bone/40 md:flex md:inset-x-8">
        <span>Campaign 01</span>
        <span className="flex items-center gap-2">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-brand" /> Film · 2026
        </span>
      </div>

      <div className="scene relative z-10">
      <motion.div
        style={{ opacity: fade, rotateX: tiltX, rotateY: tiltY, transformStyle: "preserve-3d" }}
        className="mx-auto flex min-h-[100svh] max-w-7xl flex-col justify-end px-5 pb-24 pt-32 md:px-8"
      >
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.7, ease: EASE }}
          className="eyebrow text-sand"
        >
          {BRAND.descriptor}
        </motion.p>

        <h1 className="mt-5 [transform:translateZ(48px)]">
          {[
            { text: "THE FIRST", outline: false },
            { text: "DROP.", outline: true },
          ].map((line, i) => (
            <span key={line.text} className="block overflow-hidden">
              <motion.span
                initial={{ y: "110%", rotate: 2 }}
                animate={{ y: "0%", rotate: 0 }}
                transition={{ delay: 0.15 + i * 0.12, duration: 1.05, ease: [0.19, 1, 0.22, 1] }}
                className={`display-xl block text-[17vw] leading-[0.86] md:text-[10.5rem] ${line.outline ? "outline-text" : ""}`}
              >
                {line.text}
              </motion.span>
            </span>
          ))}
        </h1>

        <div className="mt-7 flex flex-col gap-6 [transform:translateZ(22px)] md:flex-row md:items-end md:justify-between">
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="max-w-sm text-sm leading-relaxed text-bone/75 md:text-base"
          >
            Original artwork, printed on quality canvas totes. Made in small batches — and never embroidered.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.75, duration: 0.8, ease: EASE }}
            className="flex flex-wrap gap-3"
          >
            <Magnetic>
              <Link
                href="/shop"
                data-cursor="SHOP"
                className="group flex items-center gap-3 bg-bone px-7 py-4 text-[11px] font-bold uppercase tracking-widest2 text-ink transition hover:bg-sand"
              >
                EXPLORE THE FIRST DROP
                <ArrowRight size={15} className="transition group-hover:translate-x-1" />
              </Link>
            </Magnetic>
            <Magnetic>
              <Link
                href="/world"
                data-cursor="WORLD"
                className="flex items-center gap-3 border border-bone/50 px-7 py-4 text-[11px] uppercase tracking-widest2 transition hover:bg-bone hover:text-ink"
              >
                <Play size={13} className="fill-current" /> ENTER OUR WORLD
              </Link>
            </Magnetic>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="mt-14 flex items-center justify-between border-t border-bone/20 pt-5 text-[10px] uppercase tracking-[0.3em] text-bone/50"
        >
          <button
            type="button"
            onClick={() => scrollToTarget("#statement")}
            className="group flex items-center gap-3 hover:text-bone"
            aria-label="Scroll to the brand statement"
          >
            <motion.span animate={reduce ? {} : { y: [0, 6, 0] }} transition={{ repeat: Infinity, duration: 1.8 }} className="grid h-8 w-8 place-items-center border border-bone/30 group-hover:border-bone">
              <ArrowDown size={13} />
            </motion.span>
            Scroll to unfold
          </button>
          <span className="hidden md:block">Printed tote bags · Original artwork</span>
          <span>01 / 12</span>
        </motion.div>
      </motion.div>
      </div>

      {/* rotating seal */}
      <div className="pointer-events-none absolute right-6 top-28 hidden lg:block">
        <div className="relative h-28 w-28">
          <div className="spin-slow absolute inset-0 rounded-full border border-bone/25" />
          <div className="absolute inset-3 grid place-items-center rounded-full border border-bone/10">
            <Image src="/brand/unfolds-mark.png" alt="" width={44} height={48} className="opacity-80" />
          </div>
        </div>
      </div>
    </section>
  );
}
