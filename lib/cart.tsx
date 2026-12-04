"use client";
import { createContext, useContext, useEffect, useMemo, useState, ReactNode } from "react";
import type { Product } from "./products";

export interface CartLine { product: Product; color: string; qty: number; }
interface CartCtx {
  lines: CartLine[]; open: boolean; setOpen: (v: boolean) => void;
  add: (p: Product, color: string, qty?: number) => void;
  remove: (slug: string, color: string) => void;
  setQty: (slug: string, color: string, qty: number) => void;
  count: number; subtotal: number;
}
const Ctx = createContext<CartCtx | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    try { const raw = localStorage.getItem("unfolds-cart"); if (raw) setLines(JSON.parse(raw)); } catch {}
  }, []);
  useEffect(() => { try { localStorage.setItem("unfolds-cart", JSON.stringify(lines)); } catch {} }, [lines]);
  const value = useMemo<CartCtx>(() => ({
    lines, open, setOpen,
    add: (p, color, qty = 1) => {
      setLines((ls) => {
        const i = ls.findIndex((l) => l.product.slug === p.slug && l.color === color);
        if (i >= 0) { const c = [...ls]; c[i] = { ...c[i], qty: c[i].qty + qty }; return c; }
        return [...ls, { product: p, color, qty }];
      });
      setOpen(true);
    },
    remove: (slug, color) => setLines((ls) => ls.filter((l) => !(l.product.slug === slug && l.color === color))),
    setQty: (slug, color, qty) => setLines((ls) => qty <= 0 ? ls.filter((l) => !(l.product.slug === slug && l.color === color)) : ls.map((l) => (l.product.slug === slug && l.color === color ? { ...l, qty } : l))),
    count: lines.reduce((a, l) => a + l.qty, 0),
    subtotal: lines.reduce((a, l) => a + l.qty * l.product.price, 0),
  }), [lines, open]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
export function useCart() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useCart outside provider");
  return c;
}
