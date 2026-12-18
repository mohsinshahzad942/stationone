"use client";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { brands, services } from "@/lib/catalogue";
import { whatsappLink } from "@/lib/site";
import { Arrow, WhatsApp } from "./Icons";

type Status = "idle" | "sending" | "sent" | "error";

const SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

declare global {
  interface Window {
    turnstile?: { render: (el: HTMLElement, o: Record<string, unknown>) => string; reset: (id?: string) => void };
  }
}

export default function EnquiryForm({ defaultService = "", defaultMake = "", compact = false }: { defaultService?: string; defaultMake?: string; compact?: boolean }) {
  const pathname = usePathname();
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string>("");
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [waFallback, setWaFallback] = useState<string>("");
  const startedAt = useRef<number>(0);
  const tsRef = useRef<HTMLDivElement>(null);
  const tsToken = useRef("");

  useEffect(() => {
    startedAt.current = Date.now();
    if (!SITE_KEY || !tsRef.current) return;
    const render = () => {
      if (window.turnstile && tsRef.current && !tsRef.current.dataset.rendered) {
        tsRef.current.dataset.rendered = "1";
        window.turnstile.render(tsRef.current, { sitekey: SITE_KEY, theme: "dark", callback: (t: string) => (tsToken.current = t) });
      }
    };
    if (window.turnstile) return render();
    const s = document.createElement("script");
    s.src = "https://challenges.cloudflare.com/turnstile/v0/api.js";
    s.async = true;
    s.onload = render;
    document.head.appendChild(s);
  }, []);

  async function onSubmit(ev: React.FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    const form = ev.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries()) as Record<string, string>;
    // client-side checks (the server validates again)
    const fe: Record<string, string> = {};
    if (!data.name || data.name.trim().length < 2) fe.name = "Please enter your name.";
    if (!/^\+?[0-9\s()-]{7,20}$/.test(data.phone || "")) fe.phone = "Please enter a valid phone number.";
    if (!data.make) fe.make = "Please choose your vehicle make.";
    if (!data.service) fe.service = "Please choose a service.";
    if (data.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) fe.email = "Please enter a valid email address.";
    setFieldErrors(fe);
    if (Object.keys(fe).length) {
      setStatus("error");
      setError("Please check the highlighted fields.");
      const first = form.querySelector<HTMLElement>(`[name="${Object.keys(fe)[0]}"]`);
      first?.focus();
      return;
    }
    setStatus("sending");
    setError("");
    const summary = `Hello Station One Autos, I'd like to book: ${data.service} for my ${[data.make, data.model, data.year].filter(Boolean).join(" ")}. Name: ${data.name}. ${data.message ? "Details: " + data.message : ""}`;
    try {
      const res = await fetch("/api/enquiry/", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ ...data, startedAt: startedAt.current, source: pathname, turnstileToken: tsToken.current }),
      });
      const json = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string; fieldErrors?: Record<string, string>; fallback?: string };
      if (res.ok && json.ok) {
        setStatus("sent");
        (window as Window & { gtag?: (...a: unknown[]) => void }).gtag?.("event", "generate_lead", { form: "appointment" });
        form.reset();
        return;
      }
      setFieldErrors(json.fieldErrors || {});
      setError(json.error || "Something went wrong. Please try again or message us on WhatsApp.");
      setWaFallback(whatsappLink(summary));
      setStatus("error");
      if (SITE_KEY) window.turnstile?.reset();
    } catch {
      setError("You appear to be offline. Please try again, or message us on WhatsApp.");
      setWaFallback(whatsappLink(summary));
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div role="status" className="border border-line p-8 md:p-12">
        <p className="eyebrow eyebrow-gold">Enquiry received</p>
        <p className="display display-s mt-4">Thank you. Your request is with our workshop team.</p>
        <p className="mt-4 max-w-lg text-silver leading-relaxed">We&apos;ll contact you using your preferred method during opening hours to confirm the appointment. For anything urgent, WhatsApp is fastest.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href={whatsappLink()} target="_blank" rel="noopener" className="btn btn-ghost"><WhatsApp className="h-5 w-5" /> WhatsApp Us</a>
          <button type="button" onClick={() => setStatus("idle")} className="btn btn-ghost">Send another enquiry</button>
        </div>
      </div>
    );
  }

  const err = (k: string) => fieldErrors[k];
  const years = Array.from({ length: 40 }, (_, i) => String(new Date().getFullYear() + 1 - i));

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-x-8 gap-y-7 md:grid-cols-2" aria-describedby="form-status">
      <div className="hidden" aria-hidden>
        <label>Company<input type="text" name="company" tabIndex={-1} autoComplete="off" /></label>
      </div>

      <label className="grid gap-1">
        <span className="field-label">Your name *</span>
        <input name="name" autoComplete="name" required className="field" aria-invalid={!!err("name")} aria-describedby={err("name") ? "e-name" : undefined} placeholder="Full name" />
        {err("name") && <span id="e-name" className="text-sm text-[#e0745f]">{err("name")}</span>}
      </label>
      <label className="grid gap-1">
        <span className="field-label">Phone / WhatsApp *</span>
        <input name="phone" type="tel" inputMode="tel" autoComplete="tel" required className="field tabular" aria-invalid={!!err("phone")} aria-describedby={err("phone") ? "e-phone" : undefined} placeholder="+971 5X XXX XXXX" />
        {err("phone") && <span id="e-phone" className="text-sm text-[#e0745f]">{err("phone")}</span>}
      </label>

      <label className="grid gap-1">
        <span className="field-label">Vehicle make *</span>
        <select name="make" defaultValue={defaultMake} required className="field" aria-invalid={!!err("make")} aria-describedby={err("make") ? "e-make" : undefined}>
          <option value="" disabled>Select make</option>
          {[...brands].sort((a, b) => a.name.localeCompare(b.name)).map((b) => (
            <option key={b.slug} value={b.name}>{b.name}</option>
          ))}
          <option value="Other">Other</option>
        </select>
        {err("make") && <span id="e-make" className="text-sm text-[#e0745f]">{err("make")}</span>}
      </label>
      <div className="grid grid-cols-[1fr_7rem] gap-6">
        <label className="grid gap-1">
          <span className="field-label">Model</span>
          <input name="model" className="field" placeholder="e.g. Cullinan, X5, 911" maxLength={80} />
        </label>
        <label className="grid gap-1">
          <span className="field-label">Year</span>
          <select name="year" defaultValue="" className="field tabular" aria-invalid={!!err("year")}>
            <option value="">—</option>
            {years.map((y) => <option key={y} value={y}>{y}</option>)}
          </select>
        </label>
      </div>

      <label className="grid gap-1 md:col-span-2">
        <span className="field-label">Service required *</span>
        <select name="service" defaultValue={defaultService} required className="field" aria-invalid={!!err("service")} aria-describedby={err("service") ? "e-service" : undefined}>
          <option value="" disabled>Select a service</option>
          <option value="Not sure – needs diagnosis">Not sure – needs diagnosis</option>
          {services.map((s) => <option key={s.slug} value={s.name}>{s.name}</option>)}
          <option value="Service Contract">Service Contract</option>
        </select>
        {err("service") && <span id="e-service" className="text-sm text-[#e0745f]">{err("service")}</span>}
      </label>

      {!compact && (
        <label className="grid gap-1 md:col-span-2">
          <span className="field-label">What is the car doing? (optional)</span>
          <textarea name="message" rows={3} maxLength={1500} className="field resize-y" placeholder="Warning lights, noises, when it happens, previous repairs…" />
        </label>
      )}

      <fieldset className="grid gap-3">
        <legend className="field-label mb-3">Preferred contact</legend>
        <div className="flex flex-wrap gap-2">
          {["WhatsApp", "Call", "Email"].map((m, i) => (
            <label key={m}>
              <input type="radio" name="contactMethod" value={m} defaultChecked={i === 0} className="chip-input" />
              <span className="chip">{m}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <fieldset className="grid gap-3">
        <legend className="field-label mb-3">Pickup &amp; drop-off</legend>
        <div className="flex flex-wrap gap-2">
          {[["no", "I'll bring the car"], ["yes", "Please collect it"]].map(([v, l], i) => (
            <label key={v}>
              <input type="radio" name="pickup" value={v} defaultChecked={i === 0} className="chip-input" />
              <span className="chip">{l}</span>
            </label>
          ))}
        </div>
      </fieldset>

      {!compact && (
        <>
          <label className="grid gap-1">
            <span className="field-label">Email (optional)</span>
            <input name="email" type="email" autoComplete="email" className="field" aria-invalid={!!err("email")} placeholder="you@example.com" />
            {err("email") && <span className="text-sm text-[#e0745f]">{err("email")}</span>}
          </label>
          <label className="grid gap-1">
            <span className="field-label">Preferred date (optional)</span>
            <input name="preferredDate" type="date" className="field tabular [color-scheme:dark]" />
          </label>
        </>
      )}

      {SITE_KEY && <div ref={tsRef} className="md:col-span-2" />}

      <div className="flex flex-col gap-4 md:col-span-2 md:flex-row md:items-center md:justify-between">
        <p className="max-w-md text-xs leading-relaxed text-mist">
          We use these details only to respond to your enquiry. See our <a className="underline" href="/privacy-policy/">privacy policy</a>.
        </p>
        <button type="submit" disabled={status === "sending"} className="btn btn-gold justify-between disabled:opacity-60 md:min-w-[17rem]">
          {status === "sending" ? "Sending…" : "Request Appointment"} <Arrow />
        </button>
      </div>

      <div id="form-status" aria-live="polite" className="md:col-span-2">
        {status === "error" && error && (
          <div className="border-l-2 border-[#e0745f] pl-4 text-sm text-silver">
            <p>{error}</p>
            {waFallback && (
              <a href={waFallback} target="_blank" rel="noopener" className="mt-3 inline-flex items-center gap-2 text-bone underline underline-offset-4">
                <WhatsApp className="h-4 w-4" /> Send these details on WhatsApp
              </a>
            )}
          </div>
        )}
      </div>
    </form>
  );
}
