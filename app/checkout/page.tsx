"use client";
import Link from "next/link";
import { AlertTriangle } from "lucide-react";
import { useCart } from "@/lib/cart";
import { inr } from "@/lib/products";
import { isShopifyConnected, checkoutUrl } from "@/lib/shopify";

export default function CheckoutPage() {
  const { lines, subtotal } = useCart();
  const url = checkoutUrl();
  return (
    <div className="pt-28 pb-24 bg-bone min-h-screen">
      <div className="mx-auto max-w-3xl px-5 md:px-8">
        <p className="eyebrow text-oliveInk">Checkout</p>
        <h1 className="display-xl text-5xl mt-3">CHECKOUT.</h1>
        {lines.length === 0 ? (
          <p className="mt-10 text-smoke/70">Your bag is empty. <Link href="/shop" className="underline font-semibold text-ink">Shop the drop first.</Link></p>
        ) : (
          <>
            <div className="mt-8 border border-ink/15 p-6">
              <h2 className="font-display font-bold uppercase">Order summary</h2>
              <ul className="mt-4 space-y-2 text-sm">
                {lines.map((l) => (
                  <li key={l.product.slug + l.color} className="flex justify-between gap-4">
                    <span>{l.product.name} ({l.color}) × {l.qty}</span><span>{inr(l.product.price * l.qty)}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-4 pt-4 border-t border-ink/10 flex justify-between font-display font-bold">
                <span>SUBTOTAL</span><span>{inr(subtotal)}</span>
              </div>
              <p className="mt-2 text-xs text-smoke/60">Shipping & taxes calculated at checkout.</p>
            </div>
            {isShopifyConnected && url ? (
              <a href={url} className="mt-6 block text-center bg-ink text-bone py-5 text-xs tracking-widest2 font-bold hover:bg-wine transition">CONTINUE TO SECURE SHOPIFY CHECKOUT</a>
            ) : (
              <div className="mt-6 border-2 border-wine/50 bg-wine/5 p-6" role="alert">
                <p className="flex items-center gap-2 font-display font-bold text-wine"><AlertTriangle size={18} /> PAYMENT NOT CONNECTED YET</p>
                <p className="mt-3 text-sm text-smoke leading-relaxed">
                  This demo storefront is not connected to a live payment provider, so checkout is disabled.
                  No payment is taken and no order is placed. To go live, connect Shopify (Storefront API or the included Liquid theme) — see <code className="bg-ink/10 px-1">lib/shopify.ts</code> and <code className="bg-ink/10 px-1">shopify-theme/README.md</code>.
                </p>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
