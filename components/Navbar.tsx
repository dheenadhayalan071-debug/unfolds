"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { Menu, Search, ShoppingBag, X } from "lucide-react";
import { useCart } from "@/lib/cart";
import { BRAND } from "@/lib/brand";
import Logo from "./Logo";

const LINKS = [
  { href: "/", label: "HOME" },
  { href: "/shop", label: "SHOP" },
  { href: "/collections", label: "COLLECTIONS" },
  { href: "/world", label: "OUR WORLD" },
  { href: "/about", label: "ABOUT" },
];

export default function Navbar({ dark = false }: { dark?: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);
  const { count, setOpen } = useCart();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });
  const pathname = usePathname();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const active = (href: string) => mounted && (href === "/" ? pathname === "/" : pathname.startsWith(href));
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on(); window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => {
    if (!menu) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setMenu(false); };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [menu]);
  const solid = scrolled || menu;
  // Colour is driven by CSS via :has([data-hero-dark]) — SSR-safe, no flash.
  const headerState = solid ? "nav-solid bg-bone/95 backdrop-blur border-b border-ink/10" : "nav-floating";
  return (
    <>
      <header className={`nav-header fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${headerState}`}>
        <nav className="mx-auto max-w-7xl px-5 md:px-8 h-16 flex items-center justify-between" aria-label="Main">
          <Link href="/" aria-label={`${BRAND.name} home`}>
            <Logo variant="lockup" className="h-8 md:h-9" priority />
          </Link>
          <ul className="hidden md:flex items-center gap-8 text-[11px] tracking-widest2 font-semibold">
            {LINKS.map((l) => (
              <li key={l.label} className="relative">
                <Link className={`transition hover:text-wine ${active(l.href) ? "text-wine" : ""}`} href={l.href} aria-current={active(l.href) ? "page" : undefined}>{l.label}</Link>
                {active(l.href) && <motion.span layoutId="nav-dot" className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-current" />}
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-2">
            <Link href="/search" aria-label="Search" className="p-2 hover:text-wine transition"><Search size={20} /></Link>
            <button onClick={() => setOpen(true)} aria-label={`Open bag, ${count} items`} className="relative p-2 hover:text-wine transition">
              <ShoppingBag size={20} />
              {count > 0 && <span className="absolute -top-0.5 -right-0.5 bg-wine text-bone text-[10px] w-5 h-5 grid place-items-center rounded-full">{count}</span>}
            </button>
            <button onClick={() => setMenu(!menu)} aria-label={menu ? "Close menu" : "Open menu"} aria-expanded={menu} className="md:hidden p-2">
              {menu ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </nav>
      </header>
      <motion.div aria-hidden style={{ scaleX: progress }} className="fixed left-0 top-0 z-[55] h-[2px] w-full origin-left bg-brand" />
      <AnimatePresence>
        {menu && (
          <motion.div
            initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 bg-ink text-bone pt-24 px-6 md:hidden"
          >
            <ul className="space-y-2">
              {LINKS.map((l, i) => (
                <motion.li key={l.label} initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.06 * i }}>
                  <Link href={l.href} onClick={() => setMenu(false)} className="display-xl text-5xl block py-2 hover:text-sand">{l.label}</Link>
                </motion.li>
              ))}
            </ul>
            <p className="mt-10 text-smoke text-bone/60 text-sm">{BRAND.descriptor}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
