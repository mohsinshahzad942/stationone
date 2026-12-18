"use client";
import { useEffect } from "react";
import { business, telLink, whatsappLink } from "@/lib/site";

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);
  return (
    <section className="mx-auto min-h-[70svh] max-w-3xl px-5 pb-24 pt-36">
      <p className="eyebrow eyebrow-gold">Something went wrong</p>
      <h1 className="display display-l mt-5">This page didn&apos;t load properly.</h1>
      <p className="lede mt-6">Please try again. If you were booking, you can reach us directly instead.</p>
      <div className="mt-10 flex flex-wrap gap-3">
        <button type="button" onClick={reset} className="btn btn-primary">Try again</button>
        <a href={whatsappLink()} target="_blank" rel="noopener" className="btn btn-ghost">WhatsApp us</a>
        <a href={telLink} className="btn btn-ghost">Call {business.phone}</a>
      </div>
    </section>
  );
}
