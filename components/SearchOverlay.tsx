"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, CornerDownLeft, Search, X } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { COLLECTIONS, PRODUCTS, inr } from "@/lib/products";
import { lockScroll, unlockScroll } from "@/lib/scroll";

type Row =
  | { kind: "product"; key: string; title: string; meta: string; href: string; price: string }
  | { kind: "collection"; key: string; title: string; meta: string; href: string }
  | { kind: "page"; key: string; title: string; meta: string; href: string };

const PAGES: { title: string; href: string; meta: string }[] = [
  { title: "Shop all tote bags", href: "/shop", meta: "Catalogue" },
  { title: "Collections", href: "/collections", meta: "Five worlds" },
  { title: "Our world", href: "/world", meta: "Campaign & studio" },
  { title: "Brand story", href: "/about", meta: "About UNFOLDS" },
  { title: "Search page", href: "/search", meta: "Full results" },
  { title: "Shipping", href: "/shipping", meta: "Support" },
  { title: "Returns", href: "/returns", meta: "Support" },
  { title: "Contact", href: "/contact", meta: "Support" },
];

/** ⌘K palette over products, collections and pages. */
export default function SearchOverlay({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const input = useRef<HTMLInputElement>(null);
  const router = useRouter();

  useEffect(() => {
    if (!open) return;
    lockScroll();
    const t = window.setTimeout(() => input.current?.focus(), 40);
    return () => {
      window.clearTimeout(t);
      unlockScroll();
    };
  }, [open]);

  useEffect(() => {
    if (!open) {
      setQuery("");
      setActive(0);
    }
  }, [open]);

  const rows = useMemo<Row[]>(() => {
    const q = query.trim().toLowerCase();
    const products: Row[] = PRODUCTS.map((p) => ({
      kind: "product",
      key: p.slug,
      title: p.name,
      meta: `${p.printLabel} · ${p.collectionLabel} · ${p.availability === "sold-out" ? "Sold out" : "Available"}`,
      href: `/product/${p.slug}`,
      price: inr(p.price),
    }));
    const collections: Row[] = COLLECTIONS.map((c) => ({
      kind: "collection",
      key: c.slug,
      title: c.name,
      meta: c.note,
      href: `/collections/${c.slug}`,
    }));
    const pages: Row[] = PAGES.map((p) => ({ kind: "page", key: p.href, title: p.title, meta: p.meta, href: p.href }));
    const all = [...products, ...collections, ...pages];
    if (!q) return [...products.slice(0, 4), ...collections, ...pages.slice(0, 2)];
    return all.filter((r) => `${r.title} ${r.meta}`.toLowerCase().includes(q)).slice(0, 9);
  }, [query]);

  useEffect(() => setActive(0), [query]);

  const go = (row?: Row) => {
    const target = row ?? rows[active];
    if (!target) return;
    onClose();
    router.push(target.href);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[85] flex items-start justify-center bg-ink/70 px-4 pt-[12vh] backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Search UNFOLDS"
        >
          <motion.div
            initial={{ y: -16, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -12, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="w-full max-w-2xl bg-bone shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <form
              className="flex items-center gap-3 border-b border-ink/15 px-5"
              onSubmit={(e) => {
                e.preventDefault();
                go();
              }}
              role="search"
            >
              <Search size={18} className="text-smoke/50" aria-hidden />
              <label htmlFor="palette-input" className="sr-only">
                Search products, collections and pages
              </label>
              <input
                ref={input}
                id="palette-input"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Escape") onClose();
                  if (e.key === "ArrowDown") {
                    e.preventDefault();
                    setActive((a) => Math.min(a + 1, rows.length - 1));
                  }
                  if (e.key === "ArrowUp") {
                    e.preventDefault();
                    setActive((a) => Math.max(a - 1, 0));
                  }
                }}
                placeholder="Search prints, characters, pages…"
                className="flex-1 bg-transparent py-5 text-base focus:outline-none"
                autoComplete="off"
                aria-controls="palette-results"
              />
              <button type="button" onClick={onClose} aria-label="Close search" className="p-1 text-smoke/60 hover:text-wine">
                <X size={18} />
              </button>
            </form>

            <ul id="palette-results" className="max-h-[52vh] overflow-y-auto py-2" aria-label="Results">
              {rows.length === 0 && (
                <li className="px-5 py-8 text-sm text-smoke/70">
                  Nothing matched “{query}”. Try a collection — OFFBEAT, AFTER HOURS, LITTLE THINGS.
                </li>
              )}
              {rows.map((row, i) => (
                <li key={`${row.kind}-${row.key}`} id={`palette-${row.key}`}>
                  <Link
                    href={row.href}
                    onClick={onClose}
                    onMouseEnter={() => setActive(i)}
                    className={`flex items-center justify-between gap-4 px-5 py-3 text-sm ${i === active ? "bg-ink text-bone" : "text-ink"}`}
                  >
                    <span className="min-w-0">
                      <span className="block truncate font-display font-bold uppercase tracking-wide">{row.title}</span>
                      <span className={`block truncate text-xs ${i === active ? "text-bone/60" : "text-smoke/60"}`}>{row.meta}</span>
                    </span>
                    <span className="flex shrink-0 items-center gap-3">
                      {row.kind === "product" && <span className="font-display text-xs font-bold">{row.price}</span>}
                      {i === active ? <CornerDownLeft size={14} /> : <ArrowUpRight size={14} className="opacity-40" />}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>

            <div className="flex items-center justify-between border-t border-ink/15 px-5 py-3 text-[10px] uppercase tracking-[0.25em] text-smoke/55">
              <span>↑ ↓ to move · ↵ to open · esc to close</span>
              <Link href="/search" onClick={onClose} className="hover:text-wine">
                Full search
              </Link>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
