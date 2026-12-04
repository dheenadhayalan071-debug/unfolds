// Canonical site URL resolution: explicit env wins, then Vercel's production
// hostname, then localhost for development. Keeps OG tags, sitemap and robots
// correct on whatever domain the site is served from.
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "") ||
  (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "http://localhost:3000");
