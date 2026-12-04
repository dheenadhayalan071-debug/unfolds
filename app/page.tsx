"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Sparkles } from "lucide-react";
import { PRODUCTS, COLLECTIONS } from "@/lib/products";
import ProductCard from "@/components/ProductCard";
import Reveal from "@/components/Reveal";
import SplitText from "@/components/SplitText";
import Marquee from "@/components/Marquee";
import SectionHead from "@/components/SectionHead";
import Horizon from "@/components/Horizon";
import ParallaxImage from "@/components/ParallaxImage";
import Magnetic from "@/components/Magnetic";
import AmbientVideo from "@/components/AmbientVideo";
import Hero from "@/components/home/Hero";
import Lookbook from "@/components/home/Lookbook";
import ScrollWords from "@/components/ScrollWords";
import { Mascot } from "@/components/ToteVisual";
import { BRAND } from "@/lib/brand";

export default function Home() {
  return (
    <>
      <Hero />
      <Statement />
      <Ticker />
      <Drop />
      <Character />
      <Worlds />
      <Campaign />

      <Horizon
        items={[
          { src: "/images/hero-02.jpg", alt: "Campaign still at dusk", title: "After dark", note: "Sun-spiral tote, night street", index: "01" },
          { src: "/images/campaign-02.jpg", alt: "Two friends carrying printed totes", title: "Two of a kind", note: "Canvas in motion", index: "02" },
          { src: "/images/studio-02.jpg", alt: "Print studio flat-lay", title: "In the studio", note: "Ink, screens, canvas", index: "03" },
          { src: "/images/character-art.jpg", alt: "Original character artwork", title: "The Unexpected", note: "Original character art", index: "04" },
          { src: "/images/tote-flatlay.jpg", alt: "Printed tote flat-lay", title: "The weave", note: "Print surface, macro", index: "05" },
        ]}
      />

      <Studio />
      <Manifesto />
      <Lookbook />
      <Spotlight />
      <Story />
      <HowItUnfolds />
      <Newsletter />
    </>
  );
}

/* ---------------------------------------------------------------- statement */
function Statement() {
  const reduce = useReducedMotion();
  return (
    <section id="statement" className="relative overflow-hidden bg-bone py-20 md:py-40" aria-label="Brand statement">
      <div className="mx-auto max-w-5xl px-5 text-center md:px-8">
        <Reveal>
          <div className="flex items-center justify-center gap-3">
            <span className="h-px w-10 bg-ink/25" aria-hidden />
            <p className="eyebrow text-oliveInk">The UNFOLDS position</p>
            <span className="h-px w-10 bg-ink/25" aria-hidden />
          </div>
        </Reveal>
        <SplitText
          text={"NOT MADE\nTO BLEND IN."}
          as="h2"
          className="display-xl mt-7 text-[13vw] leading-[0.88] md:text-[7.5rem]"
          stagger={0.055}
        />
        <Reveal delay={0.15}>
          <p className="mx-auto mt-9 max-w-2xl font-serif text-xl italic leading-relaxed text-smoke md:text-2xl">
            “We believe fashion is an extension of who you are. Your interests, your humour, your creativity and
            everything that makes you different.”
          </p>
        </Reveal>
        <Reveal delay={0.25}>
          <p className="mt-7 text-[10px] uppercase tracking-[0.35em] text-wine">— the UNFOLDS studio</p>
        </Reveal>
        <Reveal delay={0.3}>
          <motion.div
            animate={reduce ? {} : { rotate: [0, 8, -6, 0] }}
            transition={{ repeat: Infinity, duration: 16, ease: "easeInOut" }}
            className="mx-auto mt-12 h-16 w-16 opacity-70"
          >
            <Image src="/brand/unfolds-mark.png" alt="" width={64} height={70} />
          </motion.div>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------- ticker */
function Ticker() {
  return (
    <div className="border-y border-ink/15 bg-ink py-3 text-bone" aria-hidden>
      <Marquee speed={30} className="text-[11px] uppercase tracking-[0.3em]">
        {["Printed tote bags", "Original artwork", "Made in small batches", "Never embroidered", "Designed in India"].map((t) => (
          <span key={t} className="flex items-center gap-10">
            {t} <span className="text-brand">✦</span>
          </span>
        ))}
      </Marquee>
    </div>
  );
}

/* --------------------------------------------------------------------- drop */
function Drop() {
  const featured = PRODUCTS.filter((p) => p.featured);
  const rest = PRODUCTS.filter((p) => !p.featured).slice(0, 2);
  const list = [...featured, ...rest].slice(0, 4);
  return (
    <section className="bg-bone py-16 md:py-24" aria-label="The first drop">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHead index="03" eyebrow="Shop the drop" title={"THE FIRST\nDROP."} link="/shop" linkLabel="VIEW ALL TOTES" />
        <div className="mt-10 grid gap-x-5 gap-y-10 sm:mt-12 sm:grid-cols-2 sm:gap-x-6 lg:grid-cols-4">
          {list.map((p, i) => (
            <Reveal key={p.slug} delay={i * 0.07}>
              <ProductCard product={p} quickAdd />
            </Reveal>
          ))}
        </div>
        <p className="mt-10 text-xs text-smoke/60">
          Sample catalogue — connect live inventory in Shopify (or <code className="text-ink">lib/products.ts</code>) before publishing.
        </p>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- character */
function Character() {
  return (
    <section className="relative overflow-hidden bg-smoke py-16 text-bone md:py-24" aria-label="Character universe">
      <div className="pointer-events-none absolute -right-24 top-10 h-[420px] w-[420px] rounded-full border border-bone/10" aria-hidden />
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 md:grid-cols-2 md:gap-14 md:px-8">
        <div>
          <Reveal>
            <div className="flex items-center gap-3">
              <span className="text-[10px] tracking-[0.35em] text-bone/45">04</span>
              <span className="h-px w-8 bg-bone/30" aria-hidden />
              <p className="eyebrow text-sand">Character universe</p>
            </div>
          </Reveal>
          <SplitText text={"MEET THE\nUNEXPECTED."} as="h2" className="display-xl mt-4 text-5xl md:text-7xl" />
          <Reveal delay={0.15}>
            <p className="mt-6 max-w-md leading-relaxed text-bone/75">
              {BRAND.mascotName} is our original fictional character — drawn in-house, printed on canvas, and endlessly
              adaptable. Playful, expressive, and completely ours. (Name not final — it evolves with the artwork.)
            </p>
          </Reveal>
          <Reveal delay={0.25}>
            <div className="mt-8 flex flex-wrap gap-3">
              <Magnetic>
                <Link href="/collections/character-club" className="block bg-bone px-6 py-3 text-[11px] font-bold uppercase tracking-widest2 text-ink transition hover:bg-sand">
                  SHOP CHARACTER CLUB
                </Link>
              </Magnetic>
              <Link href="/about" className="border border-bone/40 px-6 py-3 text-[11px] uppercase tracking-widest2 transition hover:bg-bone hover:text-ink">
                OUR WORLD
              </Link>
            </div>
          </Reveal>
        </div>
        <Reveal delay={0.12}>
          <div className="relative mb-4 aspect-[16/10] overflow-hidden" data-cursor="ART">
            <Image src="/images/character-art.jpg" alt="Original character artwork printed by UNFOLDS" fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
            <span className="absolute bottom-3 left-3 bg-ink/80 px-2 py-1 text-[10px] uppercase tracking-widest2 text-bone">ORIGINAL CHARACTER ARTWORK</span>
          </div>
          <div className="grid grid-cols-3 gap-4">
            {(["happy", "thinking", "surprised", "cool", "happy", "thinking"] as const).map((m, i) => (
              <motion.div key={i} whileHover={{ rotate: i % 2 ? 4 : -4, scale: 1.05 }} className="rounded-sm bg-bone p-3">
                <Mascot mood={m} className="h-auto w-full" />
              </motion.div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------- worlds */
const WORLD_IMAGES = [
  "/images/character-art.jpg",
  "/images/campaign-02.jpg",
  "/images/studio-02.jpg",
  "/images/hero-02.jpg",
  "/images/tote-flatlay.jpg",
];

function Worlds() {
  return (
    <section className="bg-bone py-16 md:py-24" aria-label="Explore the collection">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHead index="05" eyebrow="Explore the collection" title={"FIVE WORLDS.\nONE CANVAS."} />
        <Reveal delay={0.1}>
          <p className="mt-4 max-w-lg text-smoke/70">Collection concepts — not every world is stocked yet. We only list what exists.</p>
        </Reveal>
        <div className="mt-10 grid gap-3 sm:mt-12 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
          {COLLECTIONS.map((c, i) => (
            <Reveal key={c.slug} delay={i * 0.06}>
              <Link
                href={`/collections/${c.slug}`}
                className="group relative flex min-h-[250px] flex-col justify-end overflow-hidden bg-ink p-6 text-bone transition sm:min-h-[300px] sm:p-7 lg:min-h-[340px]"
                data-cursor="WORLD"
              >
                <Image
                  src={WORLD_IMAGES[i % WORLD_IMAGES.length]}
                  alt=""
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover object-[center_35%] opacity-60 transition duration-700 group-hover:scale-[1.06] group-hover:opacity-80"
                />
                <span className="absolute inset-0 bg-gradient-to-b from-ink/20 via-ink/40 to-ink/90" aria-hidden />
                <span className="outline-text absolute right-5 top-4 font-display text-[clamp(44px,12vw,68px)] font-bold leading-none text-transparent" aria-hidden>
                  0{i + 1}
                </span>
                <div className="relative">
                  <p className="text-[9px] uppercase tracking-[0.32em] text-sand">World 0{i + 1}</p>
                  <h3 className="display-xl mt-2 text-[clamp(26px,7vw,34px)]">{c.name}</h3>
                  <p className="mt-1 max-w-[32ch] text-[13px] leading-snug text-bone/75">{c.note}</p>
                </div>
                <span className="absolute bottom-5 right-5 grid h-9 w-9 place-items-center rounded-full border border-bone/45 transition group-hover:border-bone group-hover:bg-bone group-hover:text-ink">
                  <ArrowUpRight size={15} />
                </span>
              </Link>
            </Reveal>
          ))}
          <Reveal delay={0.3}>
            <Link
              href="/shop"
              className="group flex min-h-[250px] flex-col justify-between border border-ink/25 p-6 transition hover:border-wine sm:min-h-[300px] sm:p-7 lg:min-h-[340px]"
              data-cursor="ALL"
            >
              <span className="eyebrow text-oliveInk">Every print</span>
              <div>
                <h3 className="display-xl text-[clamp(26px,7vw,34px)]">ALL TOTES</h3>
                <p className="mt-1 max-w-[30ch] text-[13px] leading-snug text-smoke/70">Everything currently printed — filters for world, availability and price.</p>
                <span className="mt-4 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.22em]">
                  SHOP ALL <ArrowRight size={14} className="transition group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- campaign */
function Campaign() {
  return (
    <section className="relative bg-ink text-bone" aria-label="Campaign film">
      <div className="relative h-[58svh] overflow-hidden md:h-[78svh]">
        <AmbientVideo src={BRAND.campaignVideo} poster={BRAND.campaignPoster} alt="UNFOLDS campaign film — printed tote bags in the city" imageClassName="opacity-80" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/10 to-ink/40" />
        <div className="absolute inset-0 grid place-items-center px-5 text-center">
          <div>
            <Reveal>
              <p className="eyebrow text-sand">Campaign film</p>
            </Reveal>
            <SplitText text={"ART YOU\nCAN CARRY."} as="h2" className="display-xl mt-4 text-5xl md:text-8xl" />
            <Reveal delay={0.2}>
              <p className="mx-auto mt-5 max-w-md text-bone/80">Printed totes, streets, and close-up print detail — shot for the first drop.</p>
            </Reveal>
            <Reveal delay={0.3}>
              <Link href="/world" className="mt-8 inline-flex items-center gap-2 border border-bone/50 px-6 py-3 text-[11px] uppercase tracking-widest2 transition hover:bg-bone hover:text-ink">
                SEE THE FULL CAMPAIGN <ArrowUpRight size={14} />
              </Link>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------- studio */
function Studio() {
  const STEPS = [
    "Original graphic artwork, drawn in-house",
    "Design development & print preparation",
    "Screen printing on canvas fabric",
    "Finished tote bags, checked by hand",
  ];
  return (
    <section className="bg-bone py-16 md:py-28" aria-label="The print studio">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 md:grid-cols-2 md:gap-14 md:px-8">
        <Reveal>
          <ParallaxImage
            src="/images/studio-02.jpg"
            alt="Original artwork and a freshly printed canvas tote in the UNFOLDS print studio"
            sizes="(max-width: 768px) 100vw, 50vw"
            wrapperClassName="aspect-[4/3]"
            strength={36}
          />
        </Reveal>
        <div>
          <p className="eyebrow text-oliveInk">The print studio</p>
          <SplitText text={"FROM IMAGINATION\nTO PRINT."} as="h2" className="display-xl mt-4 text-4xl md:text-6xl" />
          <ol className="mt-8 space-y-0">
            {STEPS.map((s, i) => (
              <Reveal key={s} delay={0.06 * i}>
                <li className="group flex items-start gap-4 border-b border-ink/10 py-4">
                  <span className="font-display font-bold text-wine">0{i + 1}</span>
                  <span className="text-smoke transition group-hover:translate-x-1">{s}</span>
                </li>
              </Reveal>
            ))}
          </ol>
          <Reveal delay={0.3}>
            <p className="mt-6 text-xs text-smoke/60">Printed, never embroidered. Every UNFOLDS tote is a print — that is the whole point.</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* --------------------------------------------------------------- manifesto */
function Manifesto() {
  return (
    <section className="relative overflow-hidden bg-ink py-16 text-bone md:py-36" aria-label="Manifesto">
      <div className="mx-auto max-w-4xl px-5 md:px-8">
        <div className="flex items-center gap-3">
          <span className="text-[10px] tracking-[0.35em] text-bone/40">07</span>
          <span className="h-px w-8 bg-bone/25" aria-hidden />
          <p className="eyebrow text-sand">Manifesto</p>
        </div>
        <ScrollWords
          className="mt-8 font-display text-2xl font-medium leading-[1.35] tracking-tight md:text-[2.6rem] md:leading-[1.25]"
          text="We are not interested in the bag that disappears into a crowd. We are interested in the one you reach for because it is yours — printed with a drawing that made someone in the studio laugh, or stop, or keep going. Canvas, ink, and a point of view."
        />
        <div className="mt-12 grid gap-6 border-t border-bone/15 pt-8 text-sm text-bone/60 sm:grid-cols-3">
          <p><span className="block font-display text-xs font-bold uppercase tracking-[0.2em] text-bone">Original</span>Drawn in-house, never borrowed.</p>
          <p><span className="block font-display text-xs font-bold uppercase tracking-[0.2em] text-bone">Printed</span>Ink on canvas. Never embroidery.</p>
          <p><span className="block font-display text-xs font-bold uppercase tracking-[0.2em] text-bone">Small batch</span>Made to be carried, not collected.</p>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- spotlight */
function Spotlight() {
  const items = PRODUCTS.filter((p) => p.featured).slice(0, 2);
  return (
    <section className="bg-ink py-16 text-bone md:py-24" aria-label="Product spotlight">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHead index="08" eyebrow="Product spotlight" title={"IN THE\nSPOTLIGHT."} tone="light" link="/shop" linkLabel="ALL TOTES" />
        <div className="mt-10 grid gap-10 lg:grid-cols-2">
          {items.map((p, i) => (
            <Reveal key={p.slug} delay={i * 0.1}>
              <Link href={`/product/${p.slug}`} className="group block" data-cursor="VIEW">
                <div className="relative aspect-[4/3] overflow-hidden bg-smoke">
                  <Image
                    src={i === 0 ? "/images/hero-02.jpg" : "/images/campaign-02.jpg"}
                    alt={`${p.name} campaign photography`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover opacity-85 transition duration-700 group-hover:scale-105"
                  />
                  <span className="absolute left-4 top-4 bg-bone/90 px-2 py-1 text-[10px] uppercase tracking-widest2 text-ink">0{i + 1}</span>
                </div>
                <div className="mt-5 flex items-start justify-between gap-4">
                  <div>
                    <h3 className="display-xl text-2xl transition group-hover:text-sand md:text-3xl">{p.name}</h3>
                    <p className="mt-2 max-w-sm text-sm text-bone/70">{p.blurb}</p>
                  </div>
                  <ArrowUpRight size={20} className="mt-1 text-bone/50 transition group-hover:translate-x-1 group-hover:text-bone" />
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------- story */
function Story() {
  return (
    <section className="bg-bone py-16 md:py-28" aria-label="Brand story">
      <div className="mx-auto max-w-3xl px-5 text-center md:px-8">
        <Reveal>
          <p className="eyebrow text-oliveInk">Brand story</p>
        </Reveal>
        <SplitText text={"YOUR STYLE.\nYOUR STORY."} as="h2" className="display-xl mt-4 text-5xl md:text-7xl" />
        <Reveal delay={0.2}>
          <p className="mt-8 text-lg leading-relaxed text-smoke">
            UNFOLDS started with a simple frustration: tote bags that looked like everyone else&apos;s. We source quality
            canvas totes and print original artwork on them — characters, odd geometries, quiet jokes — so the everyday
            object becomes a small statement about who you are. No embroidery, no logos shouting, no blending in.
          </p>
        </Reveal>
        <Reveal delay={0.3}>
          <Link href="/about" className="mt-8 inline-block bg-ink px-7 py-4 text-xs tracking-widest2 text-bone transition hover:bg-wine">
            READ OUR WORLD
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------ how it unfolds */
function HowItUnfolds() {
  const STEPS = [
    { t: "Choose a print", d: "Eight original prints, each made for canvas. Filter by world, availability or mood." },
    { t: "Add it to the bag", d: "Pick a colour and quantity. The bag persists between visits on this device." },
    { t: "Checkout, honestly", d: "Payments aren't connected yet — the checkout tells you so instead of pretending to charge you." },
  ];
  return (
    <section className="border-y border-ink/12 bg-sand/25 py-14 md:py-20" aria-label="How to order">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow text-oliveInk">How it unfolds</p>
            <h2 className="display-xl mt-3 text-3xl md:text-5xl">THREE STEPS. NO DETOURS.</h2>
          </div>
          <Sparkles size={22} className="text-wine" aria-hidden />
        </div>
        <div className="mt-10 grid gap-8 md:grid-cols-3">
          {STEPS.map((s, i) => (
            <Reveal key={s.t} delay={i * 0.08}>
              <div className="border-t-2 border-ink pt-5">
                <p className="font-display text-[11px] font-bold tracking-[0.3em] text-wine">0{i + 1}</p>
                <h3 className="mt-3 font-display text-xl font-bold uppercase">{s.t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-smoke/80">{s.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* --------------------------------------------------------------- newsletter */
function Newsletter() {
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

  return (
    <section className="relative overflow-hidden bg-wine py-16 text-bone md:py-24" aria-label="Newsletter">
      <div className="pointer-events-none absolute -left-20 -top-24 h-72 w-72 rounded-full border border-bone/15" aria-hidden />
      <div className="pointer-events-none absolute -bottom-24 right-0 h-80 w-80 rounded-full border border-bone/10" aria-hidden />
      <div className="relative mx-auto max-w-3xl px-5 text-center md:px-8">
        <Reveal>
          <p className="eyebrow text-sand">Newsletter</p>
        </Reveal>
        <SplitText text={"BE PART OF THE\nNEXT DROP."} as="h2" className="display-xl mt-4 text-4xl md:text-6xl" />
        <Reveal delay={0.2}>
          <p className="mt-5 text-bone/80">Early access, studio notes and zero spam. Unsubscribe anytime.</p>
        </Reveal>
        <Reveal delay={0.3}>
          {status === "done" ? (
            <p className="mt-8 inline-block bg-bone px-6 py-4 text-sm font-semibold text-ink">You&apos;re on the list. Welcome to the next drop. ✓</p>
          ) : (
            <form className="mx-auto mt-8 flex max-w-lg flex-col gap-3 sm:flex-row" onSubmit={subscribe} noValidate>
              <label htmlFor="nl-email" className="sr-only">Email address</label>
              <input
                id="nl-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                aria-describedby="nl-msg"
                className="flex-1 border border-bone/50 bg-transparent px-4 py-4 placeholder:text-bone/50 focus:border-bone focus:outline-none"
              />
              <button type="submit" disabled={status === "sending"} className="bg-ink px-7 py-4 text-xs tracking-widest2 text-bone transition hover:bg-bone hover:text-ink disabled:opacity-60">
                {status === "sending" ? "JOINING…" : "JOIN"}
              </button>
              <p id="nl-msg" role="status" aria-live="polite" className={`w-full text-sm ${status === "error" ? "text-bone" : "text-bone/70"}`}>{message}</p>
            </form>
          )}
        </Reveal>
      </div>
    </section>
  );
}
