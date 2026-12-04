"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { LayoutGrid, Rows3, Search, SlidersHorizontal, X } from "lucide-react";
import { PRODUCTS, COLLECTIONS } from "@/lib/products";
import ProductCard from "@/components/ProductCard";

type Availability = "all" | "available" | "sold-out";
type Layout = "grid" | "editorial";

export default function ShopGrid() {
  const [collection, setCollection] = useState("all");
  const [availability, setAvailability] = useState<Availability>("all");
  const [sort, setSort] = useState("featured");
  const [layout, setLayout] = useState<Layout>("grid");
  const [q, setQ] = useState("");
  const [filtersOpen, setFiltersOpen] = useState(false);

  const list = useMemo(() => {
    const term = q.trim().toLowerCase();
    let l = collection === "all" ? [...PRODUCTS] : PRODUCTS.filter((p) => p.collection === collection);
    if (availability === "available") l = l.filter((p) => p.availability !== "sold-out");
    if (availability === "sold-out") l = l.filter((p) => p.availability === "sold-out");
    if (term) {
      l = l.filter((p) =>
        `${p.name} ${p.collectionLabel} ${p.printLabel} ${p.blurb}`.toLowerCase().includes(term),
      );
    }
    if (sort === "price-asc") l.sort((a, b) => a.price - b.price);
    if (sort === "price-desc") l.sort((a, b) => b.price - a.price);
    if (sort === "name") l.sort((a, b) => a.name.localeCompare(b.name));
    return l;
  }, [collection, availability, sort, q]);

  const activeCount = (collection !== "all" ? 1 : 0) + (availability !== "all" ? 1 : 0) + (q ? 1 : 0);

  const reset = () => {
    setQ("");
    setCollection("all");
    setAvailability("all");
  };

  return (
    <div>
      <div className="sticky top-16 z-30 -mx-5 mt-8 border-b border-ink/10 bg-bone/95 px-5 py-3 backdrop-blur md:-mx-8 md:px-8">
        <div className="flex flex-wrap items-center gap-3">
          <form className="flex min-w-[220px] flex-1 border border-ink/25 focus-within:border-ink md:max-w-sm" onSubmit={(e) => e.preventDefault()} role="search">
            <Search size={16} className="m-3 text-smoke/60" aria-hidden />
            <label htmlFor="shop-q" className="sr-only">Search tote bags</label>
            <input
              id="shop-q"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search prints, characters, moods…"
              className="flex-1 bg-transparent py-2.5 pr-3 text-sm focus:outline-none"
            />
            {q && (
              <button type="button" onClick={() => setQ("")} aria-label="Clear search" className="px-3 text-smoke/60 hover:text-wine">
                <X size={14} />
              </button>
            )}
          </form>

          <button
            type="button"
            onClick={() => setFiltersOpen((v) => !v)}
            aria-expanded={filtersOpen}
            className="flex items-center gap-2 border border-ink/25 px-3 py-2.5 text-[11px] uppercase tracking-[0.18em] md:hidden"
          >
            <SlidersHorizontal size={14} /> Filters{activeCount ? ` (${activeCount})` : ""}
          </button>

          <div className="ml-auto flex items-center gap-2">
            <label className="hidden items-center gap-2 text-[11px] uppercase tracking-[0.18em] sm:flex">
              <span className="text-smoke/60">Sort</span>
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className="border border-ink/25 bg-bone px-3 py-2 text-[11px] uppercase tracking-[0.16em]"
                aria-label="Sort products"
              >
                <option value="featured">Featured</option>
                <option value="price-asc">Price ↑</option>
                <option value="price-desc">Price ↓</option>
                <option value="name">A–Z</option>
              </select>
            </label>
            <div className="hidden border border-ink/25 sm:flex" role="group" aria-label="Layout">
              <button
                type="button"
                onClick={() => setLayout("grid")}
                aria-pressed={layout === "grid"}
                aria-label="Grid layout"
                className={`p-2.5 ${layout === "grid" ? "bg-ink text-bone" : "hover:bg-ink/5"}`}
              >
                <LayoutGrid size={15} />
              </button>
              <button
                type="button"
                onClick={() => setLayout("editorial")}
                aria-pressed={layout === "editorial"}
                aria-label="Editorial layout"
                className={`p-2.5 ${layout === "editorial" ? "bg-ink text-bone" : "hover:bg-ink/5"}`}
              >
                <Rows3 size={15} />
              </button>
            </div>
          </div>
        </div>

        <div className={`${filtersOpen ? "block" : "hidden"} mt-3 md:block`}>
          <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter by collection">
            <button
              onClick={() => setCollection("all")}
              aria-pressed={collection === "all"}
              className={`border px-3 py-1.5 text-[10px] uppercase tracking-[0.18em] ${collection === "all" ? "border-ink bg-ink text-bone" : "border-ink/25 hover:border-ink"}`}
            >
              All
            </button>
            {COLLECTIONS.map((c) => {
              const count = PRODUCTS.filter((p) => p.collection === c.slug).length;
              return (
                <button
                  key={c.slug}
                  onClick={() => setCollection(c.slug)}
                  aria-pressed={collection === c.slug}
                  className={`border px-3 py-1.5 text-[10px] uppercase tracking-[0.18em] ${collection === c.slug ? "border-ink bg-ink text-bone" : "border-ink/25 hover:border-ink"}`}
                >
                  {c.name} <span className="opacity-50">{count}</span>
                </button>
              );
            })}
            <span className="mx-1 hidden h-4 w-px bg-ink/15 sm:block" aria-hidden />
            {(["all", "available", "sold-out"] as Availability[]).map((a) => (
              <button
                key={a}
                onClick={() => setAvailability(a)}
                aria-pressed={availability === a}
                className={`border px-3 py-1.5 text-[10px] uppercase tracking-[0.18em] ${availability === a ? "border-wine bg-wine text-bone" : "border-ink/25 hover:border-wine"}`}
              >
                {a === "all" ? "Any status" : a === "available" ? "Available" : "Sold out"}
              </button>
            ))}
            {activeCount > 0 && (
              <button onClick={reset} className="ml-2 text-[10px] uppercase tracking-[0.18em] underline hover:text-wine">
                Clear ({activeCount})
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="mt-6 flex items-center justify-between">
        <p className="text-[11px] uppercase tracking-[0.22em] text-smoke/70" aria-live="polite">
          {list.length} tote{list.length === 1 ? "" : "s"}
          {q ? ` for “${q}”` : ""}
        </p>
        <p className="hidden text-[10px] uppercase tracking-[0.22em] text-smoke/40 md:block">Prices in INR</p>
      </div>

      {list.length === 0 ? (
        <div className="mt-10 border border-dashed border-ink/30 p-14 text-center">
          <p className="font-display text-xl uppercase">Nothing matched{q ? ` “${q}”` : ""}.</p>
          <p className="mt-2 text-sm text-smoke/70">Try a collection name, a print style, or clear the filters.</p>
          <button onClick={reset} className="mt-5 border border-ink px-5 py-3 text-[11px] uppercase tracking-[0.2em] hover:bg-ink hover:text-bone">
            Reset filters
          </button>
        </div>
      ) : (
        <motion.div
          layout
          className={
            layout === "grid"
              ? "mt-8 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4"
              : "mt-8 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3"
          }
        >
          <AnimatePresence mode="popLayout">
            {list.map((p, i) => (
              <motion.div
                key={p.slug}
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.4, delay: Math.min(i * 0.03, 0.24), ease: [0.22, 1, 0.36, 1] }}
              >
                <ProductCard product={p} quickAdd />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      )}
    </div>
  );
}
