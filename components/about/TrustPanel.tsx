import Image from "next/image";
import { reviews } from "@/lib/reviews";
import { business } from "@/lib/site";
import { ArrowUpRight, Star } from "../Icons";

/** Bordered panel of genuine Google reviews and workshop photos. No invented counts. */
export default function TrustPanel() {
  const pick = (name: string) => reviews.find((r) => r.name === name);
  const quotes = [pick("P B"), pick("Faye Fernando")].filter((r): r is NonNullable<typeof r> => Boolean(r));
  return (
    <section aria-labelledby="trust-title" className="bg-ink px-3 pb-24 md:px-10 md:pb-36">
      <div className="mx-auto grid max-w-[1400px] gap-4 overflow-hidden rounded-[14px] border border-white/25 p-4 md:p-8 lg:grid-cols-12 lg:gap-5">
        <div className="relative lg:col-span-4">
          <h2 id="trust-title" className="display relative text-4xl leading-[1.02] md:text-[3.4rem]">
            Trusted by<br />drivers<br />across Dubai
          </h2>
          <span aria-hidden className="ab-glass absolute right-2 top-0 hidden h-20 w-20 items-center justify-center rounded-xl text-glow md:flex"><svg viewBox="0 0 24 24" className="h-8 w-8"><path d="M12 3v18M4.2 7.5l15.6 9M4.2 16.5l15.6-9" stroke="currentColor" strokeWidth="1.6" fill="none" /></svg></span>
          <p className="body-copy mt-6 max-w-sm">
            Every review on this page is a real Google review, copied word for word. Read the rest, good and bad, on our Google profile.
          </p>
          <a href={business.googleReviewsUrl} target="_blank" rel="noopener" className="link-line mt-6 inline-flex items-center gap-2 text-sm uppercase tracking-[0.18em]">
            Google reviews <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
        {quotes.map((r, i) => (
          <figure
            key={r.name}
            className={`flex min-h-[20rem] flex-col justify-between rounded-lg p-6 transition-transform duration-500 hover:-translate-y-1.5 lg:col-span-3 ${i === 0 ? "bg-silver text-ink" : "bg-graphite"}`}
          >
            <div className={`flex gap-1 ${i === 0 ? "text-ink" : "text-champagne"}`} role="img" aria-label={`${r.rating} out of 5 stars`}>
              {Array.from({ length: r.rating }).map((_, k) => <Star key={k} />)}
            </div>
            <blockquote className={`${r.text.length < 60 ? "display text-3xl leading-tight" : "text-base leading-relaxed"} mt-6`}>
              &ldquo;{r.text}&rdquo;
            </blockquote>
            <figcaption className={`mono mt-6 text-[0.62rem] uppercase tracking-[0.18em] ${i === 0 ? "text-ink/70" : "text-mist"}`}>
              {r.name} · Google · {r.month}
            </figcaption>
          </figure>
        ))}
        <div className="relative min-h-[20rem] overflow-hidden rounded-lg lg:col-span-2 lg:-mr-12">
          <Image src="/media/rolls-royce-station-one-autos-1.webp" alt="Rolls-Royce in the Station One Autos workshop" fill sizes="(min-width:1024px) 18vw, 100vw" className="object-cover" />
        </div>
      </div>
    </section>
  );
}
