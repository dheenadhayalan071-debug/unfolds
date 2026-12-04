"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { ArrowUpRight, Menu, Search, ShoppingBag, X } from "lucide-react";
import { useCart } from "@/lib/cart";
import { BRAND } from "@/lib/brand";
import { lockScroll, unlockScroll } from "@/lib/scroll";
import Logo from "./Logo";
import SearchOverlay from "./SearchOverlay";

const LINKS = [
  { href: "/", label: "HOME" },
  { href: "/shop", label: "SHOP" },
  { href: "/collections", label: "COLLECTIONS" },
  { href: "/world", label: "OUR WORLD" },
  { href: "/about", label: "ABOUT" },
];

export default function Navbar({ dark = false }: { dark?: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  const [hide, setHide] = useState(false);
  const [menu, setMenu] = useState(false);
  const [search, setSearch] = useState(false);
  const { count, setOpen } = useCart();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });
  const pathname = usePathname();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const active = (href: string) => mounted && (href === "/" ? pathname === "/" : pathname.startsWith(href));

  useEffect(() => {
    let last = window.scrollY;
    const on = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      // tuck the bar away while reading downward, bring it back on any upward move
      const goingDown = y > last && y > 320;
      const goingUp = y < last - 6;
      if (goingDown) setHide(true);
      else if (goingUp || y < 120) setHide(false);
      last = y;
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => {
    if (!menu) return;
    lockScroll();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenu(false);
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      unlockScroll();
    };
  }, [menu]);

  // ⌘K / Ctrl-K opens the palette
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearch((v) => !v);
      }
      if (e.key === "/" && !/input|textarea|select/i.test((e.target as HTMLElement)?.tagName ?? "")) {
        e.preventDefault();
        setSearch(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // close the menu whenever the route changes
  useEffect(() => setMenu(false), [pathname]);

  const solid = scrolled || menu;
  const headerState = solid ? "nav-solid bg-bone/95 backdrop-blur border-b border-ink/10" : "nav-floating";

  return (
    <>
      <motion.header
        animate={{ y: hide && !menu ? "-100%" : "0%" }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className={`nav-header fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${headerState}`}
      >
        <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 md:px-8" aria-label="Main">
          <Link href="/" aria-label={`${BRAND.name} home`} data-cursor="HOME">
            <Logo variant="lockup" className="h-8 md:h-9" priority />
          </Link>
          <ul className="hidden items-center gap-8 text-[11px] font-semibold tracking-widest2 md:flex">
            {LINKS.map((l) => (
              <li key={l.label} className="relative">
                <Link
                  className={`link-draw transition hover:text-wine ${active(l.href) ? "text-wine" : ""}`}
                  href={l.href}
                  aria-current={active(l.href) ? "page" : undefined}
                >
                  {l.label}
                </Link>
                {active(l.href) && (
                  <motion.span layoutId="nav-dot" className="absolute -bottom-2 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-current" />
                )}
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setSearch(true)}
              aria-label="Search"
              className="p-2 transition hover:text-wine"
              data-cursor="⌘K"
            >
              <Search size={20} />
            </button>
            <button onClick={() => setOpen(true)} aria-label={`Open bag, ${count} items`} className="relative p-2 transition hover:text-wine" data-cursor="BAG">
              <ShoppingBag size={20} />
              {count > 0 && (
                <motion.span
                  key={count}
                  initial={{ scale: 0.6 }}
                  animate={{ scale: 1 }}
                  className="absolute -right-0.5 -top-0.5 grid h-5 w-5 place-items-center rounded-full bg-wine text-[10px] text-bone"
                >
                  {count}
                </motion.span>
              )}
            </button>
            <button onClick={() => setMenu(!menu)} aria-label={menu ? "Close menu" : "Open menu"} aria-expanded={menu} className="p-2 md:hidden">
              {menu ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </nav>
        <motion.div aria-hidden style={{ scaleX: progress }} className="absolute inset-x-0 bottom-0 h-px origin-left bg-wine/70" />
      </motion.header>

      <AnimatePresence>
        {menu && (
          <motion.div
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.55, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-ink px-6 pb-10 pt-24 text-bone md:hidden"
          >
            <ul>
              {LINKS.map((l, i) => (
                <motion.li
                  key={l.label}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.16 + i * 0.06, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className="border-b border-bone/15"
                >
                  <Link href={l.href} onClick={() => setMenu(false)} className="group flex items-center justify-between py-3">
                    <span className="display-xl text-4xl transition group-hover:text-sand">{l.label}</span>
                    <ArrowUpRight size={20} className="text-bone/40" />
                  </Link>
                </motion.li>
              ))}
            </ul>
            <div className="space-y-2 text-xs text-bone/60">
              <p className="eyebrow text-sand">{BRAND.descriptor}</p>
              <a href={`mailto:${BRAND.email}`} className="block underline underline-offset-4">{BRAND.email}</a>
              <a href={BRAND.instagram} target="_blank" rel="noreferrer" className="block underline underline-offset-4">Instagram</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <SearchOverlay open={search} onClose={() => setSearch(false)} />
    </>
  );
}
