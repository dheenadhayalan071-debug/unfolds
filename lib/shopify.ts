// Shopify integration readiness layer.
// This storefront is built to connect to Shopify in two ways:
//  1. Storefront API (headless): set NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN,
//     NEXT_PUBLIC_SHOPIFY_STOREFRONT_TOKEN and NEXT_PUBLIC_SHOPIFY_API_VERSION,
//     then map Storefront API products into the Product shape below.
//  2. Liquid theme: see /shopify-theme — the same design system as a native
//     Shopify theme you can upload to your store.
// Until credentials are set, the site runs on clearly-labelled demo data
// and checkout is disabled (no fake payment confirmations).

export const SHOPIFY_CONFIG = {
  storeDomain: process.env.NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN ?? "",
  storefrontToken: process.env.NEXT_PUBLIC_SHOPIFY_STOREFRONT_TOKEN ?? "",
  apiVersion: process.env.NEXT_PUBLIC_SHOPIFY_API_VERSION ?? "2024-10",
};

export const isShopifyConnected = Boolean(
  SHOPIFY_CONFIG.storeDomain && SHOPIFY_CONFIG.storefrontToken
);

export function checkoutUrl(): string | null {
  // When connected, build a Storefront API cart checkout URL here.
  // Until then, return null so the UI shows an honest "not connected" state.
  if (!isShopifyConnected) return null;
  return `https://${SHOPIFY_CONFIG.storeDomain}/cart`;
}
