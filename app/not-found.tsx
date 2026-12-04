"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, Search } from "lucide-react";
import { Mascot } from "@/components/ToteVisual";

export default function NotFound() {
  return (
    <div className="grid min-h-screen place-items-center bg-ink px-5 py-32 text-bone">
      <div className="text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9, rotate: -4 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto h-28 w-28"
        >
          <Mascot mood="surprised" className="h-full w-full" />
        </motion.div>
        <p className="display-xl mt-8 text-[22vw] leading-none text-bone/15 md:text-[10rem]">404</p>
        <h1 className="display-xl -mt-6 text-3xl md:text-5xl">THIS PAGE UNFOLDED INTO NOTHING.</h1>
        <p className="mx-auto mt-4 max-w-sm text-sm text-bone/60">
          The link is broken or the page moved. The totes are still here, though.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/" className="inline-flex items-center gap-2 bg-bone px-6 py-3 text-[11px] font-bold uppercase tracking-[0.2em] text-ink hover:bg-sand">
            <ArrowLeft size={14} /> Back home
          </Link>
          <Link href="/search" className="inline-flex items-center gap-2 border border-bone/40 px-6 py-3 text-[11px] uppercase tracking-[0.2em] hover:bg-bone hover:text-ink">
            <Search size={14} /> Search the site
          </Link>
        </div>
      </div>
    </div>
  );
}
