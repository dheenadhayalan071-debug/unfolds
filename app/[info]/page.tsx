import { notFound } from "next/navigation";
import Link from "next/link";
import { BRAND } from "@/lib/brand";

const PAGES: Record<string, { title: string; body: string[] }> = {
  shipping: {
    title: "SHIPPING",
    body: [
      "We ship printed tote bags across India. Dispatch typically takes 2–4 business days after your order is confirmed.",
      "Shipping fees are calculated at checkout based on your address. You will see the exact amount before you pay — never after.",
      "Once dispatched, you will receive tracking details by email. Please allow 3–7 business days for delivery depending on your location.",
    ],
  },
  returns: {
    title: "RETURNS",
    body: [
      "Changed your mind? You can return an unused tote bag within 7 days of delivery, in its original condition.",
      "To start a return, email us at " + BRAND.email + " with your order number. We will share return instructions.",
      "Printed items with a defect or printing error will be replaced or refunded in full — just send us a photo within 7 days of delivery.",
    ],
  },
  privacy: {
    title: "PRIVACY",
    body: [
      "We collect only the information needed to fulfil your order: name, address, email and payment details processed securely by our payment provider.",
      "We never sell your personal data. Newsletter emails are sent only to people who subscribe, and you can unsubscribe at any time.",
      "For any privacy question, contact us at " + BRAND.email + ".",
    ],
  },
  terms: {
    title: "TERMS",
    body: [
      "By using this store you agree to these terms. All product artwork is original to UNFOLDS and may not be reproduced without permission.",
      "Prices are shown in INR and may change without notice. An order is confirmed only once payment is successfully processed.",
      "Product colours may vary slightly from screen to screen due to printing and display differences.",
    ],
  },
  contact: {
    title: "CONTACT",
    body: [
      "Questions about an order, a print, or just want to say hi? Write to us at " + BRAND.email + " and we will reply within 2 business days.",
      "For the fastest updates on new drops, follow us on Instagram.",
    ],
  },
};

export function generateStaticParams() {
  return Object.keys(PAGES).map((info) => ({ info }));
}

export default function InfoPage({ params }: { params: { info: string } }) {
  const page = PAGES[params.info];
  if (!page) notFound();
  return (
    <div className="pt-28 pb-24 bg-bone min-h-screen">
      <div className="mx-auto max-w-3xl px-5 md:px-8">
        <p className="eyebrow text-oliveInk">UNFOLDS</p>
        <h1 className="display-xl text-5xl md:text-6xl mt-3">{page.title}</h1>
        <div className="mt-8 space-y-5 text-smoke leading-relaxed">
          {page.body.map((b, i) => <p key={i}>{b}</p>)}
        </div>
        <Link href="/shop" className="inline-block mt-10 bg-ink text-bone px-7 py-4 text-xs tracking-widest2 font-bold hover:bg-wine transition">BACK TO SHOP</Link>
      </div>
    </div>
  );
}
