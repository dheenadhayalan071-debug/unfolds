"use client";

import { ChevronDown } from "lucide-react";
import { ReactNode } from "react";

export type AccordionItem = { title: string; body: ReactNode };

/**
 * Native <details> under the hood: keyboard support, find-in-page and no-JS
 * behaviour come free. Only the disclosure marker is styled.
 */
export default function Accordion({
  items,
  className = "",
  defaultOpen = 0,
}: {
  items: AccordionItem[];
  className?: string;
  defaultOpen?: number | null;
}) {
  return (
    <div className={`divide-y divide-ink/12 border-y border-ink/12 ${className}`}>
      {items.map((item, i) => (
        <details key={item.title} open={defaultOpen === i} className="group">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-[11px] font-semibold uppercase tracking-[0.22em] marker:content-none [&::-webkit-details-marker]:hidden">
            {item.title}
            <ChevronDown
              size={16}
              aria-hidden
              className="shrink-0 transition-transform duration-300 group-open:rotate-180"
            />
          </summary>
          <div className="pb-6 text-sm leading-relaxed text-smoke/85">{item.body}</div>
        </details>
      ))}
    </div>
  );
}
