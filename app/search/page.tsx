"use client";
import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { PRODUCTS } from "@/lib/products";
import ProductCard from "@/components/ProductCard";

export default function SearchPage() {
  const [q, setQ] = useState("");
  const results = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return PRODUCTS;
    return PRODUCTS.filter((p) => (p.name + " " + p.collectionLabel + " " + p.printLabel + " " + p.blurb).toLowerCase().includes(s));
  }, [q]);
  return (
    <div className="pt-28 pb-24 bg-bone min-h-screen">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <p className="eyebrow text-oliveInk">Search</p>
        <h1 className="display-xl text-5xl md:text-6xl mt-3">FIND YOUR TOTE.</h1>
        <form className="mt-8 flex max-w-xl border border-ink/30 focus-within:border-ink" onSubmit={(e) => e.preventDefault()}>
          <Search size={18} className="m-4 text-smoke/50" aria-hidden />
          <label htmlFor="q" className="sr-only">Search products</label>
          <input id="q" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Try “moon”, “orbit”, “character”…" className="flex-1 bg-transparent py-4 pr-4 focus:outline-none" />
        </form>
        <p className="mt-4 text-sm text-smoke/70">{results.length} result{results.length !== 1 ? "s" : ""}{q ? ` for “${q}”` : ""}</p>
        {results.length === 0 ? (
          <p className="mt-16 text-center text-smoke/70">Nothing matched. Try a collection name or a print style.</p>
        ) : (
          <div className="mt-10 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {results.map((p) => <ProductCard key={p.slug} product={p} />)}
          </div>
        )}
      </div>
    </div>
  );
}
