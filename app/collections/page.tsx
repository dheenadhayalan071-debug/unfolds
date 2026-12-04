import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { COLLECTIONS, PRODUCTS } from "@/lib/products";

export const metadata: Metadata = {
  title: "Collections — Character Club, Offbeat, Little Things, After Hours, Culture Studies",
  description: "Five original UNFOLDS collection worlds for printed tote bags. Explore what is stocked and what is still in the studio.",
  alternates: { canonical: "/collections" },
};

export default function CollectionsPage() {
  return (
    <div className="pt-28 pb-24 bg-bone min-h-screen">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <p className="eyebrow text-oliveInk">Collections</p>
        <h1 className="display-xl text-5xl md:text-7xl mt-3">EXPLORE THE<br />COLLECTION.</h1>
        <p className="mt-4 text-smoke/70 max-w-lg">Five collection concepts. Some are stocked, some are still in the studio — we never imply inventory that doesn&apos;t exist.</p>
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {COLLECTIONS.map((c, i) => {
            const count = PRODUCTS.filter((p) => p.collection === c.slug).length;
            return (
              <Link key={c.slug} href={`/collections/${c.slug}`} className={`group relative flex flex-col justify-end overflow-hidden p-10 min-h-[260px] ${i % 2 === 0 ? "bg-ink text-bone" : "bg-[#E9E4D8]"}`}>
                <span className="absolute top-6 right-8 font-display text-6xl opacity-15">0{i + 1}</span>
                <h2 className="display-xl text-4xl">{c.name}</h2>
                <p className="mt-2 opacity-75">{c.note}</p>
                <p className="mt-4 text-[11px] tracking-widest2 font-bold">{count > 0 ? `${count} PRINTED TOTE${count > 1 ? "S" : ""}` : "CONCEPT — NOT YET STOCKED"}</p>
                <span className="mt-3 inline-flex items-center gap-2 text-[11px] tracking-widest2 font-bold">EXPLORE <ArrowRight size={14} className="transition group-hover:translate-x-1" /></span>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
