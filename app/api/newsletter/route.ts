import { NextResponse } from "next/server";

// Newsletter endpoint.
// Set NEWSLETTER_WEBHOOK_URL (Mailchimp/Klaviyo/Zapier/Sheets/Supabase edge function)
// in the environment to go live. Until then the endpoint reports honestly that
// the list is not connected — nothing is faked or silently discarded.
const hits = new Map<string, { count: number; reset: number }>();

function rateLimited(ip: string) {
  const now = Date.now();
  const entry = hits.get(ip);
  if (!entry || now > entry.reset) {
    hits.set(ip, { count: 1, reset: now + 60_000 });
    return false;
  }
  entry.count += 1;
  return entry.count > 5;
}

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "local";
  if (rateLimited(ip)) {
    return NextResponse.json({ ok: false, error: "Too many attempts. Try again in a minute." }, { status: 429 });
  }

  const body = await req.json().catch(() => null);
  const email = typeof body?.email === "string" ? body.email.trim() : "";
  if (!/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(email) || email.length > 254) {
    return NextResponse.json({ ok: false, error: "Enter a valid email address." }, { status: 400 });
  }

  const hook = process.env.NEWSLETTER_WEBHOOK_URL;
  if (!hook) {
    return NextResponse.json(
      { ok: false, error: "The mailing list is not connected yet. Email hello@unfolds.in and we'll add you." },
      { status: 503 }
    );
  }

  try {
    const res = await fetch(hook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, source: "unfolds-storefront", at: new Date().toISOString() }),
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) throw new Error(String(res.status));
  } catch {
    return NextResponse.json({ ok: false, error: "We couldn't save that just now. Please try again." }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
