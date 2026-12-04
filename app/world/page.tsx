import Link from "next/link";
import Image from "next/image";
import { Mascot } from "@/components/ToteVisual";
import Reveal from "@/components/Reveal";
import { BRAND } from "@/lib/brand";
import { PRODUCTS } from "@/lib/products";
import ProductCard from "@/components/ProductCard";

export const metadata = {
  title: "Our World — Characters, Print Studio & Philosophy | UNfolds",
  description: "Meet the original UNfolds character universe, see how artwork becomes a printed tote bag, and read the philosophy behind the label.",
  alternates: { canonical: "/world" },
};

export default function WorldPage() {
  const characterClub = PRODUCTS.filter((p) => p.collection === "character-club");
  return (
    <div className="bg-bone">
      <section data-hero-dark className="bg-ink text-bone pt-32 pb-20">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <p className="eyebrow text-sand">Our world</p>
          <h1 className="display-xl text-[13vw] md:text-[7rem] mt-4">NOT MADE<br />TO BLEND IN.</h1>
          <p className="mt-6 max-w-xl text-bone/75">A label built around original characters, printed artwork and the idea that what you carry should say something.</p>
        </div>
      </section>

      <section className="py-24" aria-labelledby="characters">
        <div className="mx-auto max-w-7xl px-5 md:px-8 grid lg:grid-cols-2 gap-14 items-center">
          <div>
            <p className="eyebrow text-oliveInk">The character universe</p>
            <h2 id="characters" className="display-xl text-5xl md:text-6xl mt-4">MEET {BRAND.mascotName.toUpperCase()}.</h2>
            <p className="mt-6 text-smoke leading-relaxed max-w-md">
              Entirely original, drawn in-house, and built to be printed. {BRAND.mascotName} shifts expression, pose and mood
              across every design — playful, a little defiant, never borrowed from anyone else&apos;s cartoon.
            </p>
            <p className="mt-4 text-sm text-smoke/60">The mascot name is not final — it lives in one config file and changes everywhere at once.</p>
            <Link href="/collections/character-club" className="inline-block mt-8 bg-ink text-bone px-7 py-4 text-xs tracking-widest2 font-bold hover:bg-wine transition">EXPLORE CHARACTER CLUB</Link>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {(["happy", "thinking", "surprised", "cool"] as const).map((m, i) => (
              <Reveal key={m} delay={i * 0.06}>
                <div className={`p-5 ${i % 3 === 0 ? "bg-smoke text-bone" : "bg-[#E9E4D8]"}`}>
                  <Mascot mood={m} className="w-full h-auto" />
                  <p className="mt-3 text-[10px] tracking-widest2 opacity-70">EXPRESSION 0{i + 1}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-smoke text-bone py-24" aria-labelledby="studio">
        <div className="mx-auto max-w-7xl px-5 md:px-8 grid lg:grid-cols-2 gap-14 items-center">
          <Reveal>
            <div className="relative aspect-[4/3] overflow-hidden">
              <Image src="/images/studio.jpg" alt="Screen printing original artwork onto canvas tote bags" fill className="object-cover" />
              <span className="absolute bottom-3 left-3 bg-ink/80 text-bone text-[10px] tracking-widest2 px-2 py-1">STUDIO IMAGERY — ILLUSTRATIVE</span>
            </div>
          </Reveal>
          <div>
            <p className="eyebrow text-sand">The print studio</p>
            <h2 id="studio" className="display-xl text-5xl mt-4">FROM IMAGINATION<br />TO PRINT.</h2>
            <ol className="mt-8 space-y-4">
              {[
                ["01", "Draw", "Original artwork, sketched and refined in-house."],
                ["02", "Prepare", "Colour separation and print prep for canvas."],
                ["03", "Print", "Screen printing onto sourced quality canvas totes."],
                ["04", "Finish", "Checked by hand, packed, sent out."],
              ].map(([n, t, d]) => (
                <li key={n} className="flex gap-5 border-b border-bone/15 pb-4">
                  <span className="font-display font-bold text-sand">{n}</span>
                  <span>
                    <span className="font-display font-bold uppercase">{t}</span>
                    <span className="block text-sm text-bone/70">{d}</span>
                  </span>
                </li>
              ))}
            </ol>
            <p className="mt-6 text-xs text-bone/50">Printed, not embroidered. Tote bags are our only current product category.</p>
          </div>
        </div>
      </section>

      <section className="py-24" aria-labelledby="club">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <p className="eyebrow text-oliveInk">From the character club</p>
          <h2 id="club" className="display-xl text-4xl md:text-5xl mt-3">PRINTED CHARACTER TOTES</h2>
          <div className="mt-10 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {characterClub.map((p) => <ProductCard key={p.slug} product={p} />)}
          </div>
        </div>
      </section>
    </div>
  );
}
