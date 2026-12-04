import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Mascot } from "@/components/ToteVisual";
import Reveal from "@/components/Reveal";
import { BRAND } from "@/lib/brand";

export const metadata: Metadata = {
  title: "About — Your style. Your story.",
  description: "UNFOLDS is a printed-tote label making original artwork carryable. Printed tote bags only — no embroidery, no apparel.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <div className="pt-28 pb-24 bg-bone min-h-screen">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <p className="eyebrow text-oliveInk">Our world · About</p>
        <h1 className="display-xl text-5xl md:text-8xl mt-4">YOUR STYLE.<br />YOUR STORY.</h1>
        <div className="mt-12 grid gap-14 lg:grid-cols-2 items-start">
          <div className="space-y-6 text-lg leading-relaxed text-smoke">
            <p>UNFOLDS is a printed-tote label built on one idea: the most ordinary object in your day — the bag you carry everything in — can say something extraordinary about you.</p>
            <p>We source quality canvas tote bags and print original graphic artwork on them. Characters, odd geometries, quiet jokes, loud type. Every design starts as a drawing in our studio and ends as ink on fabric.</p>
            <p>We currently sell <strong className="text-ink">printed tote bags only</strong>. No embroidery, no apparel — those are future possibilities, not current inventory. What we print today, we print properly.</p>
            <p className="font-serif italic text-2xl text-wine">Printed tote bags, drawn by hand and printed in small batches in India.</p>
            <Link href="/shop" className="inline-block bg-ink text-bone px-7 py-4 text-xs tracking-widest2 font-bold hover:bg-wine transition">SHOP THE DROP</Link>
          </div>
          <div>
            <Reveal>
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image src="/images/studio-02.jpg" alt="UNFOLDS print studio" fill className="object-cover" />
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="mt-8 bg-smoke text-bone p-8">
                <h2 className="display-xl text-3xl">MEET {BRAND.mascotName.toUpperCase()}</h2>
                <p className="mt-3 text-bone/75 text-sm leading-relaxed">Our original fictional mascot. Entirely ours, endlessly expressive, and the face of Character Club. The name is not final — it evolves with the artwork.</p>
                <div className="mt-6 grid grid-cols-4 gap-3">
                  {(["happy", "thinking", "surprised", "cool"] as const).map((m) => (
                    <div key={m} className="bg-bone p-2"><Mascot mood={m} className="w-full h-auto" /></div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </div>
  );
}
