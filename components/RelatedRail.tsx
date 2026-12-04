"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { ReactNode, useRef } from "react";

/** Snap-scrolling rail with pointer-friendly arrows; scrolls by ~80% of its width. */
export default function RelatedRail({ children, label }: { children: ReactNode; label: string }) {
  const ref = useRef<HTMLDivElement>(null);

  const scrollBy = (dir: number) => {
    const el = ref.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  };

  return (
    <div>
      <div className="mb-5 flex items-center justify-end gap-2">
        <button
          type="button"
          onClick={() => scrollBy(-1)}
          aria-label="Scroll products left"
          className="grid h-9 w-9 place-items-center border border-ink/25 transition hover:bg-ink hover:text-bone"
        >
          <ChevronLeft size={16} />
        </button>
        <button
          type="button"
          onClick={() => scrollBy(1)}
          aria-label="Scroll products right"
          className="grid h-9 w-9 place-items-center border border-ink/25 transition hover:bg-ink hover:text-bone"
        >
          <ChevronRight size={16} />
        </button>
      </div>
      <div
        ref={ref}
        role="region"
        aria-label={label}
        className="no-scrollbar flex snap-x snap-mandatory gap-6 overflow-x-auto pb-2 [scrollbar-width:none]"
      >
        {children}
      </div>
    </div>
  );
}
