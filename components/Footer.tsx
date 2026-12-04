import Link from "next/link";
import { Instagram, Mail } from "lucide-react";
import { BRAND } from "@/lib/brand";
import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="bg-ink text-bone mt-0">
      <div className="mx-auto max-w-7xl px-5 md:px-8 py-16 grid gap-12 md:grid-cols-4">
        <div>
          <Logo variant="full" className="h-36 md:h-40" />
          <p className="mt-3 text-sm text-bone/60 max-w-xs">Printed tote bags with original artwork. Printed, never embroidered. Tote bags are our only category.</p>
          <div className="mt-5 flex gap-3">
            <a href={BRAND.instagram} target="_blank" rel="noreferrer" aria-label="Instagram" className="border border-bone/30 p-2 hover:bg-bone hover:text-ink transition"><Instagram size={18} /></a>
            <a href={`mailto:${BRAND.email}`} aria-label="Email" className="border border-bone/30 p-2 hover:bg-bone hover:text-ink transition"><Mail size={18} /></a>
          </div>
        </div>
        <nav aria-label="Shop">
          <h3 className="eyebrow text-sand">Shop</h3>
          <ul className="mt-4 space-y-2 text-sm text-bone/80">
            <li><Link className="hover:text-bone" href="/shop">All tote bags</Link></li>
            <li><Link className="hover:text-bone" href="/collections">Collections</Link></li>
            <li><Link className="hover:text-bone" href="/search">Search</Link></li>
          </ul>
        </nav>
        <nav aria-label="Brand">
          <h3 className="eyebrow text-sand">Brand</h3>
          <ul className="mt-4 space-y-2 text-sm text-bone/80">
            <li><Link className="hover:text-bone" href="/world">Our world</Link></li>
            <li><Link className="hover:text-bone" href="/about">Brand story</Link></li>
            <li><Link className="hover:text-bone" href="/contact">Contact</Link></li>
          </ul>
        </nav>
        <nav aria-label="Support">
          <h3 className="eyebrow text-sand">Support</h3>
          <ul className="mt-4 space-y-2 text-sm text-bone/80">
            <li><Link className="hover:text-bone" href="/shipping">Shipping</Link></li>
            <li><Link className="hover:text-bone" href="/returns">Returns</Link></li>
            <li><Link className="hover:text-bone" href="/privacy">Privacy</Link></li>
            <li><Link className="hover:text-bone" href="/terms">Terms</Link></li>
          </ul>
        </nav>
      </div>
      <div className="border-t border-bone/15">
        <div className="mx-auto max-w-7xl px-5 md:px-8 py-5 flex flex-col md:flex-row justify-between gap-2 text-xs text-bone/50">
          <p>© {new Date().getFullYear()} UNfolds. All artwork is original.</p>
          <p>Demo storefront — product data is labelled demo until real inventory is connected.</p>
        </div>
      </div>
    </footer>
  );
}
