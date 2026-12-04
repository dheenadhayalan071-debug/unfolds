import type { Metadata } from "next";
import ShopGrid from "@/components/ShopGrid";

export const metadata: Metadata = {
  title: "Shop printed tote bags",
  description: "Shop UNFOLDS printed tote bags — original graphic artwork, characters and typography printed on quality canvas. Prices in INR.",
  alternates: { canonical: "/shop" },
};

export default function ShopPage() {
  return (
    <div className="pt-28 pb-24 bg-bone min-h-screen">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <p className="eyebrow text-oliveInk">Shop</p>
        <h1 className="display-xl text-5xl md:text-7xl mt-3">ALL TOTE BAGS.</h1>
        <p className="mt-4 text-smoke/70 max-w-lg">
          Printed tote bags only — no apparel, no embroidery. Prices in INR. Sample catalogue shown until live inventory is connected.
        </p>
        <ShopGrid />
      </div>
    </div>
  );
}
