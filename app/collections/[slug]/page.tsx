import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { COLLECTIONS, PRODUCTS } from "@/lib/products";
import ProductCard from "@/components/ProductCard";

export function generateStaticParams() {
  return COLLECTIONS.map((c) => ({ slug: c.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const c = COLLECTIONS.find((x) => x.slug === params.slug);
  return {
    title: c ? `${c.name} — printed tote bags` : "Collection",
    description: c ? `${c.note} Shop ${c.name} printed tote bags by UNFOLDS.` : undefined,
    alternates: { canonical: `/collections/${params.slug}` },
  };
}

export default function CollectionPage({ params }: { params: { slug: string } }) {
  const c = COLLECTIONS.find((x) => x.slug === params.slug);
  if (!c) notFound();
  const list = PRODUCTS.filter((p) => p.collection === c.slug);
  return (
    <div className="pt-28 pb-24 bg-bone min-h-screen">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Link href="/collections" className="text-[11px] tracking-widest2 font-bold hover:text-wine">← ALL COLLECTIONS</Link>
        <p className="eyebrow text-oliveInk mt-6">Collection</p>
        <h1 className="display-xl text-5xl md:text-7xl mt-3">{c.name}</h1>
        <p className="mt-4 text-smoke/70">{c.note}</p>
        {list.length === 0 ? (
          <div className="mt-16 border border-dashed border-ink/30 p-12 text-center">
            <p className="font-display text-2xl uppercase">Still in the studio.</p>
            <p className="mt-2 text-smoke/70">This collection concept isn&apos;t stocked yet. Join the newsletter to hear first.</p>
            <Link href="/shop" className="inline-block mt-6 bg-ink text-bone px-6 py-3 text-xs tracking-widest2">SHOP WHAT EXISTS</Link>
          </div>
        ) : (
          <div className="mt-12 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {list.map((p) => <ProductCard key={p.slug} product={p} />)}
          </div>
        )}
      </div>
    </div>
  );
}
