"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Plus } from "lucide-react";
import { Product, inr } from "@/lib/products";
import { useCart } from "@/lib/cart";
import ToteVisual from "./ToteVisual";
import Tilt from "./Tilt";

export default function ProductCard({ product, quickAdd = false }: { product: Product; quickAdd?: boolean }) {
  const soldOut = product.availability === "sold-out";
  const { add, setOpen } = useCart();
  const reduce = useReducedMotion();

  return (
    <Tilt className="h-full">
    <motion.article layout className="group relative flex h-full flex-col bg-bone">
      <div className="relative overflow-hidden bg-[#E9E4D8]">
        <Link
          href={`/product/${product.slug}`}
          className="media-zoom relative block aspect-[4/5]"
          aria-label={`View ${product.name}`}
          data-cursor="VIEW"
        >
          <div className="absolute inset-0 grid place-items-center p-8">
            <ToteVisual print={product.print} accent={product.accent} className="h-full w-auto drop-shadow-xl" />
          </div>
          {soldOut && (
            <span className="absolute inset-0 grid place-items-center bg-bone/60">
              <span className="border border-ink bg-bone px-4 py-2 text-xs tracking-widest2">SOLD OUT</span>
            </span>
          )}
          <span className="absolute bottom-0 left-0 flex items-center gap-1 bg-ink px-3 py-2 text-[10px] uppercase tracking-[0.2em] text-bone opacity-0 transition duration-300 group-hover:opacity-100">
            VIEW PRODUCT <ArrowUpRight size={13} />
          </span>
        </Link>

        {quickAdd && !soldOut && (
          <button
            type="button"
            onClick={() => {
              add(product, product.colors[0], 1);
              setOpen(true);
            }}
            aria-label={`Add ${product.name} to bag`}
            className="absolute right-3 top-3 grid h-10 w-10 place-items-center bg-bone text-ink opacity-100 transition hover:bg-ink hover:text-bone md:opacity-0 md:group-hover:opacity-100 md:focus-visible:opacity-100"
          >
            <Plus size={16} />
          </button>
        )}
      </div>

      <div className="flex flex-1 flex-col pt-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="font-display text-sm font-bold uppercase leading-tight">
              <Link href={`/product/${product.slug}`} className="link-draw transition hover:text-wine">
                {product.name}
              </Link>
            </h3>
            <p className="mt-1 text-xs text-smoke/70">
              {product.printLabel} · {product.collectionLabel}
            </p>
          </div>
          <p className="whitespace-nowrap font-display font-bold">{inr(product.price)}</p>
        </div>
        <div className="mt-2 flex items-center gap-2" aria-hidden={reduce ? true : undefined}>
          <span className={`h-1.5 w-1.5 rounded-full ${soldOut ? "bg-smoke/40" : product.availability === "low-stock" ? "bg-wine" : "bg-oliveInk"}`} />
          <p className={`text-[10px] uppercase tracking-[0.22em] ${product.availability === "low-stock" ? "text-wine" : "text-oliveInk"}`}>
            {product.availability === "in-stock" ? "AVAILABLE" : product.availability === "low-stock" ? "LOW STOCK" : "SOLD OUT"}
          </p>
        </div>
      </div>
    </motion.article>
    </Tilt>
  );
}
