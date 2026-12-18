import { reviews } from "@/lib/reviews";
import { business } from "@/lib/site";
import { ArrowUpRight, Star } from "./Icons";

const fmt = (m: string) => new Date(m + "-01T00:00:00Z").toLocaleDateString("en-GB", { month: "long", year: "numeric", timeZone: "UTC" });

export default function Reviews({ compact = false }: { compact?: boolean }) {
  if (compact) {
    const picks = reviews.filter((r) => r.text.length > 60 && r.text.length < 380).slice(0, 3);
    return (
      <div>
        <ul className="grid gap-px overflow-hidden rounded-sm border border-line bg-line md:grid-cols-3">
          {picks.map((r) => (
            <li key={r.name} className="flex flex-col bg-ink p-8 md:p-10">
              <div role="img" className="flex gap-1 text-champagne" aria-label={`${r.rating} out of 5 stars`}>{Array.from({ length: r.rating }).map((_, i) => <Star key={i} className="h-3.5 w-3.5" />)}</div>
              <p className="mt-6 flex-1 font-serif text-xl italic leading-relaxed text-bone md:text-2xl">“{r.text}”</p>
              <p className="mt-6 text-xs uppercase tracking-[0.18em] text-mist">{r.name} · {fmt(r.month)}</p>
            </li>
          ))}
        </ul>
        <a href={business.googleReviewsUrl} target="_blank" rel="noopener" className="link-line mt-10 text-sm uppercase tracking-[0.18em] text-silver">
          Read all reviews on Google <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
      </div>
    );
  }
  const [lead, ...rest] = [reviews[6], ...reviews.filter((_, i) => i !== 6)];
  return (
    <div className="grid gap-12 lg:grid-cols-12">
      <figure className="lg:col-span-6">
        <div role="img" className="flex gap-1 text-champagne" aria-label="5 out of 5 stars">{Array.from({ length: 5 }).map((_, i) => <Star key={i} />)}</div>
        <blockquote className="mt-6">
          <p className="font-serif text-[clamp(1.35rem,2.1vw,1.9rem)] italic leading-[1.4] text-bone">“{lead.text}”</p>
        </blockquote>
        <figcaption className="mt-6 text-sm text-mist">{lead.name} · Google review · {fmt(lead.month)}</figcaption>
        <a href={business.googleReviewsUrl} target="_blank" rel="noopener" className="link-line mt-10 text-sm uppercase tracking-[0.18em] text-silver">
          Read all reviews on Google <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
      </figure>
      <ul className="grid gap-px overflow-hidden rounded-sm border border-line bg-line sm:grid-cols-2 lg:col-span-6">
        {rest.slice(0, 6).map((r) => (
          <li key={r.name} className="bg-ink p-6">
            <div role="img" className="flex gap-0.5 text-champagne" aria-label={`${r.rating} out of 5 stars`}>{Array.from({ length: r.rating }).map((_, i) => <Star key={i} className="h-3 w-3" />)}</div>
            <p className="mt-4 line-clamp-6 whitespace-pre-line text-[0.95rem] leading-relaxed text-silver">{r.text}</p>
            <p className="mt-4 text-xs text-mist">{r.name} · {fmt(r.month)}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
