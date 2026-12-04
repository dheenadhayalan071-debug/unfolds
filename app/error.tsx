"use client";
import Link from "next/link";

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <div className="grid min-h-screen place-items-center bg-bone px-5 py-32 text-center">
      <p className="display-xl text-8xl text-ink/10">500</p>
      <p className="eyebrow mt-2 text-wine">Something unfolded wrong</p>
      <h1 className="display-xl mt-4 text-4xl md:text-6xl">TRY THAT AGAIN.</h1>
      <p className="mt-4 text-smoke/70 max-w-md mx-auto">The page hit an unexpected error. Nothing was lost — your bag is saved on this device.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <button onClick={reset} className="bg-ink text-bone px-7 py-4 text-xs tracking-widest2 font-bold hover:bg-wine transition">RELOAD PAGE</button>
        <Link href="/shop" className="border border-ink px-7 py-4 text-xs tracking-widest2">BACK TO SHOP</Link>
      </div>
    </div>
  );
}
