import type { Metadata } from "next";
import "./globals.css";
import { CartProvider } from "@/lib/cart";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/CartDrawer";
import IntroLoader from "@/components/IntroLoader";
import Cursor from "@/components/Cursor";
import SmoothScroll from "@/components/SmoothScroll";
import PageTransition from "@/components/PageTransition";
import { BRAND } from "@/lib/brand";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: `${BRAND.name} — Printed Tote Bags & Original Artwork`, template: `%s | ${BRAND.name}` },
  keywords: ["printed tote bags", "graphic tote bag", "original illustration", "UNFOLDS", "India tote bags"],
  robots: { index: true, follow: true },
  description: "UNFOLDS makes printed tote bags with original graphic artwork — characters, typography and abstract prints on quality canvas. Made in small batches.",
  openGraph: {
    title: `${BRAND.name} — Printed Tote Bags & Original Artwork`,
    description: "Printed tote bags with original graphic artwork, made in small batches.",
    type: "website",
    images: [{ url: "/brand/og-image.jpg", width: 1200, height: 630, alt: "UNFOLDS — printed tote bags" }],
  },
  twitter: { card: "summary_large_image", title: `${BRAND.name} — Printed Tote Bags & Original Artwork` },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <CartProvider>
          <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:z-[100] focus:bg-ink focus:text-bone focus:px-4 focus:py-2">Skip to content</a>
          <SmoothScroll />
          <Cursor />
          <IntroLoader />
          <PageTransition />
          <Navbar dark />
          <main id="main">{children}</main>
          <Footer />
          <CartDrawer />
        </CartProvider>
      </body>
    </html>
  );
}
