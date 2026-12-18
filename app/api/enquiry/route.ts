import { NextResponse } from "next/server";
import { enquirySchema, enquiryText } from "@/lib/enquiry";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// Best-effort, per-instance rate limit: 5 enquiries per IP per 10 minutes.
const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  const arr = (hits.get(ip) || []).filter((t) => now - t < 10 * 60_000);
  arr.push(now);
  hits.set(ip, arr);
  if (hits.size > 5000) hits.clear();
  return arr.length > 5;
}

async function verifyTurnstile(token: string, ip: string) {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return true; // not enabled
  if (!token) return false;
  const r = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
    method: "POST",
    body: new URLSearchParams({ secret, response: token, remoteip: ip }),
  });
  const d = (await r.json().catch(() => ({}))) as { success?: boolean };
  return !!d.success;
}

export async function POST(req: Request) {
  const ip = (req.headers.get("x-forwarded-for") || "").split(",")[0].trim() || "unknown";
  const origin = req.headers.get("origin");
  const host = req.headers.get("host");
  if (origin && host && new URL(origin).host !== host) {
    return NextResponse.json({ ok: false, error: "Invalid origin." }, { status: 403 });
  }
  if (limited(ip)) {
    return NextResponse.json({ ok: false, error: "Too many requests. Please try again in a few minutes or contact us on WhatsApp." }, { status: 429 });
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }
  const parsed = enquirySchema.safeParse(body);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const k = String(issue.path[0] ?? "form");
      if (!fieldErrors[k]) fieldErrors[k] = issue.message;
    }
    // Honeypot hits get a generic answer.
    if (fieldErrors.company) return NextResponse.json({ ok: false, error: "Unable to send." }, { status: 400 });
    return NextResponse.json({ ok: false, error: "Please check the highlighted fields.", fieldErrors }, { status: 422 });
  }
  const e = parsed.data;
  if (e.startedAt && Date.now() - e.startedAt < 2500) {
    return NextResponse.json({ ok: false, error: "Unable to send." }, { status: 400 });
  }
  if (!(await verifyTurnstile(e.turnstileToken, ip))) {
    return NextResponse.json({ ok: false, error: "Spam check failed. Please try again." }, { status: 400 });
  }

  const text = enquiryText(e);
  const delivered: string[] = [];
  const errors: string[] = [];

  if (process.env.SMTP_HOST && process.env.ENQUIRY_TO) {
    try {
      const nodemailer = await import("nodemailer");
      const transport = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port: Number(process.env.SMTP_PORT || 465),
        secure: (process.env.SMTP_SECURE || "true") === "true",
        auth: process.env.SMTP_USER ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS } : undefined,
      });
      await transport.sendMail({
        from: process.env.ENQUIRY_FROM || process.env.SMTP_USER,
        to: process.env.ENQUIRY_TO,
        replyTo: e.email || undefined,
        subject: `Website enquiry: ${e.service} – ${[e.make, e.model].filter(Boolean).join(" ")} (${e.name})`,
        text,
      });
      delivered.push("email");
    } catch (err) {
      console.error("[enquiry] smtp failed", err);
      errors.push("email");
    }
  }

  if (process.env.ENQUIRY_WEBHOOK_URL) {
    try {
      const r = await fetch(process.env.ENQUIRY_WEBHOOK_URL, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ ...e, turnstileToken: undefined, company: undefined, receivedAt: new Date().toISOString(), text }),
      });
      if (!r.ok) throw new Error(`webhook ${r.status}`);
      delivered.push("webhook");
    } catch (err) {
      console.error("[enquiry] webhook failed", err);
      errors.push("webhook");
    }
  }

  if (!delivered.length) {
    const notConfigured = !errors.length;
    return NextResponse.json(
      {
        ok: false,
        error: notConfigured
          ? "Online booking is temporarily unavailable. Please send your details on WhatsApp instead."
          : "We couldn't send your enquiry just now. Please send it on WhatsApp instead.",
        fallback: "whatsapp",
      },
      { status: 503 },
    );
  }
  return NextResponse.json({ ok: true });
}
