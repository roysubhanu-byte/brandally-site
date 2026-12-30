import { NextResponse } from "next/server";

export const runtime = "nodejs";

// Lead magnet slug -> Kit form ID. Unknown slugs are rejected.
const FORMS: Record<string, number> = {
  "dog-playbook": 10402288,
};

const KIT = "https://api.kit.com/v4";
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// Basic per-IP rate limit (per server instance): 5 submits per 10 minutes.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_HITS = 5;
const hits = new Map<string, number[]>();

function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > MAX_HITS;
}

function str(v: unknown, max: number) {
  return typeof v === "string" ? v.trim().slice(0, max) : "";
}

function normalizeUrl(raw: string) {
  if (!raw) return null;
  try {
    const u = new URL(/^https?:\/\//i.test(raw) ? raw : `https://${raw}`);
    if (!/^https?:$/.test(u.protocol) || !u.hostname.includes(".") || /\s/.test(raw)) return null;
    return u.toString();
  } catch {
    return null;
  }
}

function cleanReferrer(raw: string) {
  try {
    const u = new URL(raw);
    return /^https?:$/.test(u.protocol) ? u.toString().slice(0, 1000) : undefined;
  } catch {
    return undefined;
  }
}

async function kit(path: string, body: unknown, key: string) {
  const res = await fetch(`${KIT}${path}`, {
    method: "POST",
    headers: { "X-Kit-Api-Key": key, "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify(body),
    cache: "no-store",
  });
  let data: Record<string, unknown> = {};
  try {
    data = await res.json();
  } catch {}
  return { status: res.status, ok: res.status === 200 || res.status === 201, data };
}

const fail = (status = 400) => NextResponse.json({ ok: false }, { status });

export async function POST(req: Request) {
  const key = process.env.KIT_API_KEY;
  if (!key) {
    console.error("[kit-subscribe] KIT_API_KEY is not set");
    return fail(500);
  }

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return fail();
  }

  // Honeypot: bots fill the hidden field. Pretend success, do nothing.
  if (str(body.company_fax, 200)) return NextResponse.json({ ok: true });

  const ip = (req.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || "unknown";
  if (limited(ip)) return fail(429);

  const slug = str(body.slug, 60);
  const formId = FORMS[slug];
  const email = str(body.email, 254).toLowerCase();
  const website = normalizeUrl(str(body.website_url, 300));
  const business = str(body.business_name, 150);
  const referrer = cleanReferrer(str(body.referrer, 1000));

  if (!formId || !EMAIL_RE.test(email) || !website || !business) return fail();

  try {
    // Call 1: create (or update) the subscriber with custom fields.
    const sub = await kit(
      "/subscribers",
      { email_address: email, state: "inactive", fields: { website_url: website, business_name: business } },
      key,
    );
    if (Array.isArray(sub.data.warnings) && sub.data.warnings.length) {
      console.warn("[kit-subscribe] create subscriber warnings:", sub.data.warnings);
    }
    if (!sub.ok) {
      console.error("[kit-subscribe] create subscriber failed", sub.status, sub.data.errors ?? sub.data);
      return fail(502);
    }

    // Call 2: add to the form. This triggers Kit's email with the PDF.
    const add = await kit(`/forms/${formId}/subscribers`, { email_address: email, ...(referrer ? { referrer } : {}) }, key);
    if (!add.ok) {
      console.error("[kit-subscribe] add to form failed", add.status, add.data.errors ?? add.data);
      return fail(502);
    }

    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error("[kit-subscribe] network error", e instanceof Error ? e.message : "unknown");
    return fail(502);
  }
}

export function GET() {
  return NextResponse.json({ ok: false }, { status: 405, headers: { Allow: "POST" } });
}
