"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { COLLECTIONS, PRODUCTS } from "@/lib/products";
import SplitText from "@/components/SplitText";

const PREVIEW: Record<string, string> = {
  "character-club": "/images/character-art.jpg",
  offbeat: "/images/tote-flatlay.jpg",
  "little-things": "/images/studio-02.jpg",
  "after-hours": "/images/hero-02.jpg",
  "culture-studies": "/images/campaign-02.jpg",
};

export default function CollectionsIndex() {
  const [hover, setHover] = useState<string | null>(null);

  return (
    <div className="min-h-screen bg-bone pb-24 pt-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <p className="eyebrow text-oliveInk">Collections</p>
        <SplitText text={"FIVE WORLDS.\nONE CANVAS."} as="h1" className="display-xl mt-3 text-5xl md:text-7xl" />
        <p className="mt-5 max-w-lg text-smoke/70">
          Five collection concepts. Some are stocked, some are still in the studio — we never imply inventory that
          doesn&apos;t exist.
        </p>

        <div className="mt-14 grid gap-12 lg:grid-cols-[1.15fr_0.85fr]">
          <ul className="border-t border-ink/15" onMouseLeave={() => setHover(null)}>
            {COLLECTIONS.map((c, i) => {
              const count = PRODUCTS.filter((p) => p.collection === c.slug).length;
              const isHover = hover === c.slug;
              return (
                <li key={c.slug} className="border-b border-ink/15">
                  <Link
                    href={`/collections/${c.slug}`}
                    onMouseEnter={() => setHover(c.slug)}
                    onFocus={() => setHover(c.slug)}
                    className="group flex items-center justify-between gap-6 py-7"
                    data-cursor="ENTER"
                  >
                    <span className="flex items-baseline gap-5">
                      <span className="text-[10px] tracking-[0.3em] text-smoke/45">0{i + 1}</span>
                      <span className="display-xl text-3xl transition-colors duration-300 group-hover:text-wine md:text-5xl">
                        {c.name}
                      </span>
                    </span>
                    <span className="flex items-center gap-5">
                      <span className="hidden text-[10px] uppercase tracking-[0.22em] text-smoke/55 sm:block">
                        {count > 0 ? `${count} printed tote${count > 1 ? "s" : ""}` : "Concept — not yet stocked"}
                      </span>
                      <ArrowUpRight size={20} className={`transition duration-300 ${isHover ? "text-wine" : "text-ink/40"}`} />
                    </span>
                  </Link>
                  <div className="relative overflow-hidden pb-7 lg:hidden">
                    <div className="relative aspect-[16/9]">
                      <Image src={PREVIEW[c.slug]} alt={`${c.name} artwork preview`} fill sizes="100vw" className="object-cover" />
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>

          <div className="hidden lg:block">
            <div className="sticky top-28">
              <div className="relative aspect-[4/5] overflow-hidden bg-[#E9E4D8]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={hover ?? "default"}
                    initial={{ opacity: 0, scale: 1.03 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={PREVIEW[hover ?? "character-club"]}
                      alt="Collection artwork preview"
                      fill
                      sizes="40vw"
                      className="object-cover"
                    />
                  </motion.div>
                </AnimatePresence>
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/80 to-transparent p-5">
                  <p className="text-[10px] uppercase tracking-[0.3em] text-bone/70">Preview</p>
                  <p className="font-display text-lg font-bold uppercase text-bone">
                    {hover ? COLLECTIONS.find((c) => c.slug === hover)?.name : "Hover a world"}
                  </p>
                </div>
              </div>
              <p className="mt-4 text-xs leading-relaxed text-smoke/60">
                Previews are campaign artwork, not inventory. A collection only shows products once real totes are
                assigned to it.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-ink/15 pt-8">
          <p className="text-sm text-smoke/70">Looking for everything we print?</p>
          <Link href="/shop" className="link-draw text-[11px] font-bold uppercase tracking-[0.22em]">
            Shop all tote bags
          </Link>
        </div>
      </div>
    </div>
  );
}
