import type { MetadataRoute } from "next";
import { PRODUCTS, COLLECTIONS } from "@/lib/products";

const BASE = process.env.NEXT_PUBLIC_SITE_URL ?? "https://unfolds.in";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ["", "/shop", "/collections", "/world", "/about", "/search", "/contact", "/shipping", "/returns", "/privacy", "/terms"];
  return [
    ...staticRoutes.map((r) => ({ url: `${BASE}${r}`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: r === "" ? 1 : 0.7 })),
    ...COLLECTIONS.map((c) => ({ url: `${BASE}/collections/${c.slug}`, lastModified: new Date(), priority: 0.6 })),
    ...PRODUCTS.map((p) => ({ url: `${BASE}/product/${p.slug}`, lastModified: new Date(), priority: 0.8 })),
  ];
}
