import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Product, inr } from "@/lib/products";
import ToteVisual from "./ToteVisual";

export default function ProductCard({ product }: { product: Product }) {
  const soldOut = product.availability === "sold-out";
  return (
    <article className="group relative flex flex-col bg-bone">
      <Link href={`/product/${product.slug}`} className="relative block overflow-hidden bg-[#E9E4D8] aspect-[4/5]" aria-label={`View ${product.name}`}>
        <div className="absolute inset-0 grid place-items-center p-8 transition-transform duration-700 group-hover:scale-[1.06]">
          <ToteVisual print={product.print} accent={product.accent} className="h-full w-auto drop-shadow-xl" />
        </div>
        {soldOut && (
          <span className="absolute inset-0 grid place-items-center bg-bone/60">
            <span className="border border-ink px-4 py-2 text-xs tracking-widest2 bg-bone">SOLD OUT</span>
          </span>
        )}
        <span className="absolute bottom-3 right-3 flex items-center gap-1 bg-ink text-bone text-[11px] tracking-widest px-3 py-2 opacity-0 translate-y-2 transition group-hover:opacity-100 group-hover:translate-y-0">
          VIEW PRODUCT <ArrowUpRight size={14} />
        </span>
      </Link>
      <div className="pt-4 flex items-start justify-between gap-3">
        <div>
          <h3 className="font-display font-bold uppercase text-sm leading-tight">
            <Link href={`/product/${product.slug}`} className="hover:text-wine transition">{product.name}</Link>
          </h3>
          <p className="text-xs text-smoke/70 mt-1">{product.printLabel} · {product.collectionLabel}</p>
        </div>
        <p className="font-display font-bold whitespace-nowrap">{inr(product.price)}</p>
      </div>
      <p className={`text-[11px] tracking-widest mt-2 ${product.availability === "low-stock" ? "text-wine" : "text-oliveInk"}`}>
        {product.availability === "in-stock" ? "AVAILABLE" : product.availability === "low-stock" ? "LOW STOCK" : "SOLD OUT"}
      </p>
    </article>
  );
}
