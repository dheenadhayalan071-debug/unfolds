"use client";
import { useMemo, useState } from "react";
import { Search, SlidersHorizontal } from "lucide-react";
import { PRODUCTS, COLLECTIONS } from "@/lib/products";
import ProductCard from "@/components/ProductCard";

export default function ShopGrid() {
  const [collection, setCollection] = useState("all");
  const [sort, setSort] = useState("featured");
  const [q, setQ] = useState("");

  const list = useMemo(() => {
    const term = q.trim().toLowerCase();
    let l = collection === "all" ? [...PRODUCTS] : PRODUCTS.filter((p) => p.collection === collection);
    if (term) l = l.filter((p) => (p.name + " " + p.collectionLabel + " " + p.printLabel + " " + p.blurb).toLowerCase().includes(term));
    if (sort === "price-asc") l.sort((a, b) => a.price - b.price);
    if (sort === "price-desc") l.sort((a, b) => b.price - a.price);
    if (sort === "name") l.sort((a, b) => a.name.localeCompare(b.name));
    return l;
  }, [collection, sort, q]);

  return (
    <div>
      <div className="mt-10 flex flex-col gap-5">
        <form className="flex max-w-md border border-ink/40 focus-within:border-ink" onSubmit={(e) => e.preventDefault()} role="search">
          <Search size={18} className="m-3.5 text-smoke/60" aria-hidden />
          <label htmlFor="shop-q" className="sr-only">Search tote bags</label>
          <input id="shop-q" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search prints, characters, moods…" className="flex-1 bg-transparent py-3 pr-4 text-sm focus:outline-none" />
          {q && <button type="button" onClick={() => setQ("")} className="px-3 text-xs tracking-widest2 text-smoke/60 hover:text-wine">CLEAR</button>}
        </form>
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by collection">
            <button onClick={() => setCollection("all")} aria-pressed={collection === "all"} className={`px-4 py-2 text-[11px] tracking-widest2 border ${collection === "all" ? "bg-ink text-bone border-ink" : "border-ink/50 hover:border-ink"}`}>ALL</button>
            {COLLECTIONS.map((c) => (
              <button key={c.slug} onClick={() => setCollection(c.slug)} aria-pressed={collection === c.slug} className={`px-4 py-2 text-[11px] tracking-widest2 border ${collection === c.slug ? "bg-ink text-bone border-ink" : "border-ink/50 hover:border-ink"}`}>{c.name}</button>
            ))}
          </div>
          <label className="ml-auto flex items-center gap-2 text-[11px] tracking-widest2">
            <SlidersHorizontal size={14} aria-hidden /> SORT
            <select value={sort} onChange={(e) => setSort(e.target.value)} className="border border-ink/50 bg-bone px-3 py-2" aria-label="Sort products">
              <option value="featured">Featured</option>
              <option value="price-asc">Price: low to high</option>
              <option value="price-desc">Price: high to low</option>
              <option value="name">Name A–Z</option>
            </select>
          </label>
        </div>
      </div>

      <p className="mt-6 text-xs tracking-widest2 text-smoke/70" aria-live="polite">{list.length} TOTE{list.length === 1 ? "" : "S"}</p>

      {list.length === 0 ? (
        <div className="mt-12 border border-dashed border-ink/30 p-12 text-center">
          <p className="font-display text-xl uppercase">Nothing matched “{q}”.</p>
          <button onClick={() => { setQ(""); setCollection("all"); }} className="mt-4 text-xs tracking-widest2 underline">Reset filters</button>
        </div>
      ) : (
        <div className="mt-8 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {list.map((p) => <ProductCard key={p.slug} product={p} />)}
        </div>
      )}
    </div>
  );
}
