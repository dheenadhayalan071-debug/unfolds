"use client";
import Link from "next/link";
import Image from "next/image";
import { useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, ArrowRight } from "lucide-react";
import { PRODUCTS, COLLECTIONS } from "@/lib/products";
import ProductCard from "@/components/ProductCard";
import Reveal from "@/components/Reveal";
import GsapHeadline from "@/components/GsapHeadline";
import AmbientVideo from "@/components/AmbientVideo";
import { Mascot } from "@/components/ToteVisual";
import { BRAND } from "@/lib/brand";

function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "16%"]);
  return (
    <section ref={ref} data-hero-dark className="relative min-h-[100svh] bg-ink text-bone overflow-hidden" aria-label="Campaign hero">
      <motion.div style={{ y }} className="absolute inset-0">
        <AmbientVideo
          src={BRAND.heroVideo}
          poster={BRAND.heroPoster}
          priority
          imageClassName="opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/75 via-ink/25 to-ink/85" />
        <div className="pointer-events-none absolute inset-0 opacity-[0.18] mix-blend-overlay" style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='140' height='140'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3'/%3E%3C/filter%3E%3Crect width='140' height='140' filter='url(%23n)' opacity='0.55'/%3E%3C/svg%3E\")" }} />
      </motion.div>
      <div className="relative z-10 mx-auto max-w-7xl px-5 md:px-8 pt-32 pb-24 min-h-[100svh] flex flex-col justify-end">
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.15 }} className="eyebrow text-sand">{BRAND.descriptor}</motion.p>
        <motion.h1 initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.8, ease: [0.22, 1, 0.36, 1] }} className="display-xl text-[14vw] md:text-[9rem] mt-4">
          THE FIRST<br /><span className="outline-text">DROP.</span>
        </motion.h1>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.55 }} className="mt-6 max-w-md text-bone/80">Original artwork, printed on quality canvas totes. Made in small batches.</motion.p>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }} className="mt-8 flex flex-wrap gap-3">
          <Link href="/shop" className="bg-bone text-ink px-7 py-4 text-xs tracking-widest2 font-bold hover:bg-sand transition">SHOP THE DROP</Link>
          <Link href="/world" className="border border-bone/50 px-7 py-4 text-xs tracking-widest2 hover:bg-bone hover:text-ink transition">ENTER OUR WORLD</Link>
        </motion.div>
        <div className="mt-14 flex items-center gap-3 text-bone/60 text-[11px] tracking-widest2">
          <motion.span animate={reduce ? {} : { y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 1.8 }}><ArrowDown size={16} /></motion.span> SCROLL
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [message, setMessage] = useState("");

  async function subscribe(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    setMessage("");
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (data.ok) {
        setStatus("done");
        setEmail("");
      } else {
        setStatus("error");
        setMessage(data.error ?? "Something went wrong. Please try again.");
      }
    } catch {
      setStatus("error");
      setMessage("Network error — please try again.");
    }
  }
  const featured = PRODUCTS.filter((p) => p.featured);
  return (
    <>
      <Hero />

      {/* 2 — Brand statement */}
      <section className="bg-bone py-28 md:py-40" aria-label="Brand statement">
        <div className="mx-auto max-w-5xl px-5 md:px-8 text-center">
          <Reveal><p className="eyebrow text-oliveInk">The UNfolds position</p></Reveal>
          <Reveal delay={0.1}>
            <h2 className="display-xl text-5xl md:text-8xl mt-6"><GsapHeadline text="NOT MADE TO" className="display-xl" /><br /><GsapHeadline text="BLEND IN." className="display-xl" /></h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-8 text-lg md:text-2xl leading-relaxed text-smoke max-w-2xl mx-auto">
              “We believe fashion is an extension of who you are. Your interests, your humour, your creativity and everything that makes you different.”
            </p>
          </Reveal>
          <Reveal delay={0.3}><p className="mt-8 font-serif italic text-xl text-wine">— the UNfolds studio</p></Reveal>
        </div>
      </section>

      {/* marquee */}
      <div className="bg-ink text-bone overflow-hidden py-3" aria-hidden>
        <div className="marquee flex gap-10 whitespace-nowrap text-sm tracking-widest2 animate-[marquee_22s_linear_infinite]">
          {Array.from({ length: 8 }).map((_, i) => <span key={i}>PRINTED TOTE BAGS ✦ ORIGINAL ARTWORK ✦ MADE IN SMALL BATCHES ✦</span>)}
        </div>
      </div>

      {/* 3 — First drop */}
      <section className="bg-bone py-24" aria-label="The first drop">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <p className="eyebrow text-oliveInk">Shop the drop</p>
                <h2 className="display-xl text-5xl md:text-7xl mt-3">SHOP THE TOTES.</h2>
              </div>
              <Link href="/shop" className="group inline-flex items-center gap-2 text-xs tracking-widest2 font-bold border-b-2 border-ink pb-1 hover:text-wine hover:border-wine transition">
                VIEW ALL TOTES <ArrowRight size={16} className="transition group-hover:translate-x-1" />
              </Link>
            </div>
          </Reveal>
          <div className="mt-12 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((p, i) => <Reveal key={p.slug} delay={i * 0.08}><ProductCard product={p} /></Reveal>)}
          </div>
          <p className="mt-10 text-xs text-smoke/60">* Demo product data — clearly labelled until real inventory is connected.</p>
        </div>
      </section>

      {/* 4 — Character universe */}
      <section className="bg-smoke text-bone py-24 md:py-32 overflow-hidden" aria-label="Character universe">
        <div className="mx-auto max-w-7xl px-5 md:px-8 grid md:grid-cols-2 gap-14 items-center">
          <div>
            <Reveal><p className="eyebrow text-sand">Character universe</p></Reveal>
            <Reveal delay={0.1}><h2 className="display-xl text-5xl md:text-7xl mt-4">MEET THE<br />UNEXPECTED.</h2></Reveal>
            <Reveal delay={0.2}>
              <p className="mt-6 text-bone/75 leading-relaxed max-w-md">
                {BRAND.mascotName} is our original fictional character — drawn in-house, printed on canvas, and endlessly adaptable. Playful, expressive, and completely ours. (Name not final — it evolves with the artwork.)
              </p>
            </Reveal>
            <Reveal delay={0.3}>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/collections/character-club" className="bg-bone text-ink px-6 py-3 text-xs tracking-widest2 font-bold hover:bg-sand transition">SHOP CHARACTER CLUB</Link>
                <Link href="/about" className="border border-bone/40 px-6 py-3 text-xs tracking-widest2 hover:bg-bone hover:text-ink transition">OUR WORLD</Link>
              </div>
            </Reveal>
          </div>
          <Reveal delay={0.15}>
            <div className="relative mb-4 aspect-[16/10] overflow-hidden">
              <Image src="/images/character-art.jpg" alt="Original character artwork printed by UNfolds" fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
              <span className="absolute bottom-3 left-3 bg-ink/80 text-bone text-[10px] tracking-widest2 px-2 py-1">ORIGINAL CHARACTER ARTWORK</span>
            </div>
            <div className="grid grid-cols-3 gap-4">
              {(["happy", "thinking", "surprised", "cool", "happy", "thinking"] as const).map((m, i) => (
                <motion.div key={i} whileHover={{ rotate: i % 2 ? 4 : -4, scale: 1.05 }} className="bg-bone rounded-sm p-3">
                  <Mascot mood={m} className="w-full h-auto" />
                </motion.div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 5 — Collections */}
      <section className="bg-bone py-24" aria-label="Explore the collection">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <Reveal>
            <p className="eyebrow text-oliveInk">Explore the collection</p>
            <h2 className="display-xl text-5xl md:text-7xl mt-3">FIVE WORLDS.<br />ONE CANVAS.</h2>
            <p className="mt-4 text-smoke/70 max-w-lg">Collection concepts — not every world is stocked yet. We only list what exists.</p>
          </Reveal>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {COLLECTIONS.map((c, i) => (
              <Reveal key={c.slug} delay={i * 0.06}>
                <Link href={`/collections/${c.slug}`} className={`group relative flex flex-col justify-end overflow-hidden p-8 min-h-[220px] ${i % 3 === 0 ? "bg-ink text-bone" : i % 3 === 1 ? "bg-oliveDeep text-bone" : "bg-sand text-ink"}`}>
                  <span className="absolute top-5 right-6 font-display text-5xl opacity-20">0{i + 1}</span>
                  <h3 className="display-xl text-3xl">{c.name}</h3>
                  <p className="mt-2 text-sm opacity-90">{c.note}</p>
                  <span className="mt-4 inline-flex items-center gap-2 text-[11px] tracking-widest2 font-bold">EXPLORE <ArrowRight size={14} className="transition group-hover:translate-x-1" /></span>
                </Link>
              </Reveal>
            ))}
            <Reveal delay={0.3}>
              <Link href="/shop" className="block border-2 border-dashed border-ink/30 p-8 min-h-[220px] flex flex-col justify-end hover:border-wine transition">
                <h3 className="display-xl text-3xl">ALL TOTES</h3>
                <p className="mt-2 text-sm text-smoke/70">Everything currently printed.</p>
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 6 — Campaign film */}
      <section className="relative bg-ink text-bone" aria-label="Campaign film">
        <div className="relative h-[70vh] overflow-hidden">
          <AmbientVideo src={BRAND.campaignVideo} poster={BRAND.campaignPoster} alt="UNFOLDS campaign film — printed tote bags in the city" imageClassName="opacity-80" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/40" />
          <div className="absolute inset-0 grid place-items-center text-center px-5">
            <div>
              <Reveal><p className="eyebrow text-sand">Campaign film</p></Reveal>
              <Reveal delay={0.1}><h2 className="display-xl text-5xl md:text-8xl mt-4">ART YOU<br />CAN CARRY.</h2></Reveal>
              <Reveal delay={0.2}><p className="mt-5 text-bone/80 max-w-md mx-auto">Printed totes, streets, and close-up print detail — shot for the first drop.</p></Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* 7 — Print studio */}
      <section className="bg-bone py-24" aria-label="The print studio">
        <div className="mx-auto max-w-7xl px-5 md:px-8 grid md:grid-cols-2 gap-14 items-center">
          <Reveal>
            <div className="relative aspect-[4/3] overflow-hidden">
              <Image src="/images/studio.jpg" alt="Print studio — screen printing artwork onto canvas tote bags" fill className="object-cover" />
              <span className="absolute bottom-3 left-3 bg-ink text-bone text-[10px] tracking-widest2 px-2 py-1">ILLUSTRATIVE STUDIO PHOTO</span>
            </div>
          </Reveal>
          <div>
            <Reveal><p className="eyebrow text-oliveInk">The print studio</p></Reveal>
            <Reveal delay={0.1}><h2 className="display-xl text-5xl md:text-6xl mt-4">FROM IMAGINATION<br />TO PRINT.</h2></Reveal>
            <Reveal delay={0.2}>
              <ol className="mt-8 space-y-5">
                {["Original graphic artwork, drawn in-house", "Design development & print preparation", "Screen printing on canvas fabric", "Finished tote bags, checked by hand"].map((s, i) => (
                  <li key={s} className="flex gap-4 items-start border-b border-ink/10 pb-4">
                    <span className="font-display font-bold text-wine">0{i + 1}</span>
                    <span className="text-smoke">{s}</span>
                  </li>
                ))}
              </ol>
            </Reveal>
            <Reveal delay={0.3}><p className="mt-6 text-xs text-smoke/60">Printed, never embroidered. Every UNfolds tote is a print — that is the whole point.</p></Reveal>
          </div>
        </div>
      </section>

      {/* 8 — Product spotlight */}
      <section className="bg-ink text-bone py-24" aria-label="Product spotlight">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <Reveal><p className="eyebrow text-sand">Product spotlight</p></Reveal>
          <div className="mt-10 grid gap-10 lg:grid-cols-2">
            {PRODUCTS.filter((p) => p.featured).slice(0, 2).map((p, i) => (
              <Reveal key={p.slug} delay={i * 0.1}>
                <Link href={`/product/${p.slug}`} className="group block">
                  <div className="relative aspect-[4/3] overflow-hidden bg-smoke">
                    <Image src={i === 0 ? "/images/campaign.jpg" : "/images/tote-flatlay.jpg"} alt={`${p.name} campaign photography`} fill className="object-cover opacity-85 transition duration-700 group-hover:scale-105" />
                    <span className="absolute bottom-4 left-4 bg-bone text-ink text-[10px] tracking-widest2 px-2 py-1">CAMPAIGN PHOTO — REPLACE WITH PRODUCT SHOOT</span>
                  </div>
                  <h3 className="display-xl text-3xl mt-5 group-hover:text-sand transition">{p.name}</h3>
                  <p className="mt-2 text-bone/70">{p.blurb}</p>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 9 — Brand story */}
      <section className="bg-bone py-28" aria-label="Brand story">
        <div className="mx-auto max-w-3xl px-5 md:px-8 text-center">
          <Reveal><p className="eyebrow text-oliveInk">Brand story</p></Reveal>
          <Reveal delay={0.1}><h2 className="display-xl text-5xl md:text-7xl mt-4">YOUR STYLE.<br />YOUR STORY.</h2></Reveal>
          <Reveal delay={0.2}>
            <p className="mt-8 text-lg leading-relaxed text-smoke">
              UNfolds started with a simple frustration: tote bags that looked like everyone else&apos;s. We source quality canvas totes and print original artwork on them — characters, odd geometries, quiet jokes — so the everyday object becomes a small statement about who you are. No embroidery, no logos shouting, no blending in.
            </p>
          </Reveal>
          <Reveal delay={0.3}><Link href="/about" className="inline-block mt-8 bg-ink text-bone px-7 py-4 text-xs tracking-widest2 font-bold hover:bg-wine transition">READ OUR WORLD</Link></Reveal>
        </div>
      </section>

      {/* 10 — Newsletter */}
      <section className="bg-wine text-bone py-24" aria-label="Newsletter">
        <div className="mx-auto max-w-3xl px-5 md:px-8 text-center">
          <Reveal><p className="eyebrow text-sand">Newsletter</p></Reveal>
          <Reveal delay={0.1}><h2 className="display-xl text-4xl md:text-6xl mt-4">BE PART OF THE<br />NEXT DROP.</h2></Reveal>
          <Reveal delay={0.2}>
            <p className="mt-5 text-bone/80">Early access, studio notes and zero spam. Unsubscribe anytime.</p>
          </Reveal>
          <Reveal delay={0.3}>
            {status === "done" ? (
              <p className="mt-8 inline-block bg-bone text-ink px-6 py-4 text-sm font-semibold">You&apos;re on the list. Welcome to the next drop. ✓</p>
            ) : (
              <form className="mt-8 flex flex-col sm:flex-row gap-3 max-w-lg mx-auto" onSubmit={subscribe} noValidate>
                <label htmlFor="nl-email" className="sr-only">Email address</label>
                <input id="nl-email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="your@email.com" aria-describedby="nl-msg" className="flex-1 bg-transparent border border-bone/50 px-4 py-4 placeholder:text-bone/50 focus:outline-none focus:border-bone" />
                <button type="submit" disabled={status === "sending"} className="bg-ink text-bone px-7 py-4 text-xs tracking-widest2 font-bold hover:bg-bone hover:text-ink transition disabled:opacity-60">{status === "sending" ? "JOINING…" : "JOIN"}</button>
                <p id="nl-msg" role="status" aria-live="polite" className={`w-full text-sm ${status === "error" ? "text-bone" : "text-bone/70"}`}>{message}</p>
              </form>
            )}
          </Reveal>
        </div>
      </section>
    </>
  );
}
