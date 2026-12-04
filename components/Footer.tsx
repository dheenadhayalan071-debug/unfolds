"use client";

import Link from "next/link";
import { ArrowUp, Instagram, Mail } from "lucide-react";
import { BRAND } from "@/lib/brand";
import { scrollToTarget } from "@/lib/scroll";
import Logo from "./Logo";
import Marquee from "./Marquee";

const COLUMNS = [
  {
    title: "Shop",
    links: [
      { label: "All tote bags", href: "/shop" },
      { label: "Collections", href: "/collections" },
      { label: "Search", href: "/search" },
      { label: "The bag", href: "/cart" },
    ],
  },
  {
    title: "Brand",
    links: [
      { label: "Our world", href: "/world" },
      { label: "Brand story", href: "/about" },
      { label: "Contact", href: "/contact" },
      { label: "Instagram", href: BRAND.instagram, external: true },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "Shipping", href: "/shipping" },
      { label: "Returns", href: "/returns" },
      { label: "Privacy", href: "/privacy" },
      { label: "Terms", href: "/terms" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="relative mt-0 overflow-hidden bg-ink text-bone">
      <div className="border-b border-bone/15 py-5">
        <Marquee speed={38} className="text-bone/25">
          {["PRINTED TOTE BAGS", "ORIGINAL ARTWORK", "MADE IN SMALL BATCHES", "NEVER EMBROIDERED"].map((t) => (
            <span key={t} className="display-xl flex items-center gap-10 text-2xl md:text-4xl">
              {t} <span className="text-brand">✦</span>
            </span>
          ))}
        </Marquee>
      </div>

      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 md:grid-cols-4 md:px-8">
        <div>
          <Logo variant="full" className="h-36 md:h-40" />
          <p className="mt-3 max-w-xs text-sm text-bone/60">
            Printed tote bags with original artwork. Printed, never embroidered. Tote bags are our only category.
          </p>
          <div className="mt-5 flex gap-3">
            <a
              href={BRAND.instagram}
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram (opens in a new tab)"
              className="border border-bone/30 p-2 transition hover:bg-bone hover:text-ink"
            >
              <Instagram size={18} />
            </a>
            <a href={`mailto:${BRAND.email}`} aria-label="Email us" className="border border-bone/30 p-2 transition hover:bg-bone hover:text-ink">
              <Mail size={18} />
            </a>
          </div>
        </div>

        {COLUMNS.map((col) => (
          <nav key={col.title} aria-label={col.title}>
            <h3 className="eyebrow text-sand">{col.title}</h3>
            <ul className="mt-4 space-y-2 text-sm text-bone/80">
              {col.links.map((l) => (
                <li key={l.label}>
                  {l.external ? (
                    <a href={l.href} target="_blank" rel="noreferrer" className="link-draw hover:text-bone">
                      {l.label} ↗
                    </a>
                  ) : (
                    <Link href={l.href} className="link-draw hover:text-bone">
                      {l.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>

      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 border-t border-bone/15 px-5 py-5 text-xs text-bone/50 md:flex-row md:items-center md:px-8">
        <p>© {new Date().getFullYear()} UNFOLDS. All artwork is original.</p>
        <p className="max-w-md md:text-center">Sample catalogue — connect live inventory in Shopify before publishing.</p>
        <button type="button" onClick={() => scrollToTarget(0, 0)} className="group inline-flex items-center gap-2 text-bone/70 hover:text-bone">
          BACK TO TOP
          <span className="grid h-8 w-8 place-items-center border border-bone/30 transition group-hover:bg-bone group-hover:text-ink">
            <ArrowUp size={14} />
          </span>
        </button>
      </div>
    </footer>
  );
}
