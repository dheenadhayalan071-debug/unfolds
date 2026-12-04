import Link from "next/link";
import { Mascot } from "@/components/ToteVisual";
import Reveal from "@/components/Reveal";
import SplitText from "@/components/SplitText";
import ParallaxImage from "@/components/ParallaxImage";
import AmbientVideo from "@/components/AmbientVideo";
import Marquee from "@/components/Marquee";
import { BRAND } from "@/lib/brand";
import { PRODUCTS } from "@/lib/products";
import ProductCard from "@/components/ProductCard";

export const metadata = {
  title: "Our World — Characters, Print Studio & Philosophy | UNFOLDS",
  description: "Meet the original UNFOLDS character universe, see how artwork becomes a printed tote bag, and read the philosophy behind the label.",
  alternates: { canonical: "/world" },
};

export default function WorldPage() {
  const characterClub = PRODUCTS.filter((p) => p.collection === "character-club");
  return (
    <div className="bg-bone">
      <section data-hero-dark className="relative overflow-hidden bg-ink pb-20 pt-32 text-bone">
        <div className="pointer-events-none absolute -right-32 top-10 h-[520px] w-[520px] rounded-full border border-bone/10" aria-hidden />
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <p className="eyebrow text-sand">Our world</p>
          <SplitText text={"NOT MADE\nTO BLEND IN."} as="h1" className="display-xl mt-4 text-[12vw] md:text-[7rem]" stagger={0.06} />
          <Reveal delay={0.2}>
            <p className="mt-6 max-w-xl text-bone/75">A label built around original characters, printed artwork and the idea that what you carry should say something.</p>
          </Reveal>
          <div className="mt-10 flex flex-wrap gap-3 text-[10px] uppercase tracking-[0.28em] text-bone/50">
            <span className="border border-bone/25 px-3 py-2">Campaign 01</span>
            <span className="border border-bone/25 px-3 py-2">Character universe</span>
            <span className="border border-bone/25 px-3 py-2">Print studio</span>
          </div>
        </div>
      </section>

      <section className="relative h-[62vh] overflow-hidden bg-ink" aria-label="Campaign film">
        <AmbientVideo src={BRAND.campaignVideo} poster={BRAND.campaignPoster} alt="UNFOLDS campaign film" imageClassName="opacity-80" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/30" />
        <div className="absolute inset-0 grid place-items-center text-center">
          <div>
            <p className="eyebrow text-sand">The campaign</p>
            <p className="display-xl mt-3 text-4xl text-bone md:text-6xl">ART YOU CAN CARRY.</p>
          </div>
        </div>
      </section>

      <div className="border-y border-bone/15 bg-ink py-3 text-bone/60" aria-hidden>
        <Marquee speed={34} className="text-[10px] uppercase tracking-[0.32em]">
          {["Original characters", "Printed canvas", "Small batches", "Never embroidered"].map((t) => (
            <span key={t} className="flex items-center gap-10">{t} <span className="text-brand">✦</span></span>
          ))}
        </Marquee>
      </div>

      <section className="py-24" aria-labelledby="characters">
        <div className="mx-auto max-w-7xl px-5 md:px-8 grid lg:grid-cols-2 gap-14 items-center">
          <div>
            <p className="eyebrow text-oliveInk">The character universe</p>
            <SplitText text={`MEET ${BRAND.mascotName.toUpperCase()}.`} as="h2" className="display-xl mt-4 text-5xl md:text-6xl" />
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
            <ParallaxImage
              src="/images/studio-02.jpg"
              alt="Original artwork and a freshly printed canvas tote in the UNFOLDS print studio"
              sizes="(max-width: 1024px) 100vw, 50vw"
              wrapperClassName="aspect-[4/3]"
              strength={38}
            />
          </Reveal>
          <div>
            <p className="eyebrow text-sand">The print studio</p>
            <SplitText text={"FROM IMAGINATION\nTO PRINT."} as="h2" className="display-xl mt-4 text-5xl" />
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
