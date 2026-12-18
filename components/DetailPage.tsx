import Image from "next/image";
import Link from "next/link";
import type { Block, PageDoc } from "@/lib/content";
import Breadcrumbs, { type Crumb } from "./Breadcrumbs";
import RichSections, { Blocks } from "./RichContent";
import FaqList from "./Faq";
import EnquiryForm from "./EnquiryForm";
import { Arrow, WhatsApp } from "./Icons";
import { whatsappLink, business, telLink } from "@/lib/site";

export type RelatedLink = { href: string; title: string; text?: string; image?: string };

/** Splits the migrated intro into the lead paragraph(s) and the "highlights" that followed it. */
function splitIntro(intro: Block[]) {
  const lead: Block[] = [];
  let i = 0;
  while (i < intro.length && intro[i].t === "p" && lead.length < 2) lead.push(intro[i++]);
  return { lead, rest: intro.slice(i) };
}

/** Turns runs of (h3, p) pairs into a definition grid, leaving other blocks as prose. */
function Highlights({ blocks }: { blocks: Block[] }) {
  const out: React.ReactNode[] = [];
  let i = 0;
  let k = 0;
  while (i < blocks.length) {
    const pairs: { t: string; d: string }[] = [];
    while (i + 1 < blocks.length && (blocks[i].t === "h3" || blocks[i].t === "h4") && blocks[i + 1].t === "p") {
      pairs.push({ t: (blocks[i] as { x: string }).x, d: (blocks[i + 1] as { x: string }).x });
      i += 2;
    }
    if (pairs.length >= 2) {
      out.push(
        <dl key={k++} className="my-10 grid gap-px overflow-hidden border border-line bg-line sm:grid-cols-2">
          {pairs.map((p) => (
            <div key={p.t} className="bg-ink p-6">
              <dt className="font-medium text-bone">{p.t}</dt>
              <dd className="mt-2 text-[0.95rem] leading-relaxed text-silver">{p.d}</dd>
            </div>
          ))}
        </dl>,
      );
      continue;
    }
    if (pairs.length === 1) {
      out.push(
        <div key={k++} className="prose-auto">
          <h3>{pairs[0].t}</h3>
          <p>{pairs[0].d}</p>
        </div>,
      );
      continue;
    }
    // consume until the next pair-run
    const chunk: Block[] = [];
    while (i < blocks.length && !(i + 1 < blocks.length && (blocks[i].t === "h3" || blocks[i].t === "h4") && blocks[i + 1].t === "p" && i + 3 < blocks.length && (blocks[i + 2].t === "h3" || blocks[i + 2].t === "h4"))) {
      chunk.push(blocks[i++]);
      if (chunk.length > 40) break;
    }
    if (!chunk.length) chunk.push(blocks[i++]);
    out.push(
      <div key={k++} className="prose-auto">
        <Blocks blocks={chunk} />
      </div>,
    );
  }
  return <>{out}</>;
}

export default function DetailPage({
  doc,
  crumbs,
  eyebrow,
  heroImage,
  heroAlt,
  related,
  relatedTitle = "Related services",
  extra,
  serviceName,
  defaultMake,
  whatsappText,
}: {
  doc: PageDoc;
  crumbs: Crumb[];
  eyebrow: string;
  heroImage?: string;
  heroAlt?: string;
  related?: RelatedLink[];
  relatedTitle?: string;
  extra?: React.ReactNode;
  serviceName?: string;
  defaultMake?: string;
  whatsappText?: string;
}) {
  const { lead, rest } = splitIntro(doc.intro);
  const h1 = doc.h1 || doc.title;
  return (
    <>
      <section className="relative border-b border-line pt-28 md:pt-36">
        <div className="mx-auto grid max-w-[1600px] gap-12 px-5 pb-16 md:px-10 lg:grid-cols-12 lg:pb-24">
          <div className="lg:col-span-7 lg:pr-8">
            <Breadcrumbs items={crumbs} />
            <p className="eyebrow eyebrow-gold mt-10">{eyebrow}</p>
            <h1 className={`display mt-5 max-w-[22ch] ${h1.length > 55 ? "display-m" : "display-l"}`}>{h1}</h1>
            <div className="lede mt-8 max-w-2xl space-y-4">
              {lead.map((b, i) => (b.t === "p" ? <p key={i}>{b.x}</p> : null))}
            </div>
            <div className="mt-10 flex flex-wrap gap-3">
              <a href="#book" className="btn btn-primary">Book Your Appointment <Arrow /></a>
              <a href={whatsappLink(whatsappText)} target="_blank" rel="noopener" className="btn btn-ghost"><WhatsApp className="h-[18px] w-[18px]" /> WhatsApp Our Experts</a>
            </div>
            <p className="mt-6 text-sm text-mist">
              <a href={telLink} className="tabular hover:text-bone">{business.phone}</a> · {business.hoursLabel}
            </p>
          </div>
          {heroImage && (
            <div className="relative lg:col-span-5">
              <div className="relative aspect-[4/5] overflow-hidden rounded-sm bg-graphite">
                <Image src={heroImage} alt={heroAlt || h1} fill priority sizes="(min-width:1024px) 40vw, 100vw" className="object-cover" />
              </div>
              <p className="mt-3 text-xs uppercase tracking-[0.18em] text-mist">Photographed at Station One Autos, Al Quoz</p>
            </div>
          )}
        </div>
      </section>

      {(rest.length > 0 || doc.sections.length > 0) && (
        <section className="mx-auto max-w-[1600px] px-5 pt-10 md:px-10 md:pt-16">
          {/* The full migrated article stays in the page for search engines, folded for customers. */}
          <details className="guide group border-y border-line">
            <summary className="flex cursor-pointer items-center justify-between gap-6 py-7">
              <span>
                <span className="eyebrow eyebrow-gold block">Full guide</span>
                <span className="mt-2 block text-xl font-medium text-bone md:text-2xl">Read more about {serviceName || h1}</span>
              </span>
              <span aria-hidden className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-line text-champagne transition-transform group-open:rotate-45">+</span>
            </summary>
            <div className="pb-10">
              {rest.length > 0 && (
                <div className="max-w-5xl">
                  <Highlights blocks={rest} />
                </div>
              )}
              {doc.sections.length > 0 && <RichSections sections={doc.sections} altFallback={h1} />}
            </div>
          </details>
        </section>
      )}

      {extra}

      {related && related.length > 0 && (
        <section aria-labelledby="related-title" className="border-t border-line bg-coal">
          <div className="mx-auto max-w-[1600px] px-5 py-20 md:px-10 md:py-28">
            <h2 id="related-title" className="display display-m">{relatedTitle}</h2>
            <ul className="mt-12 grid gap-8 md:grid-cols-3">
              {related.map((r) => (
                <li key={r.href}>
                  <Link href={r.href} className="group block">
                    {r.image && (
                      <div className="relative aspect-[16/10] overflow-hidden rounded-sm bg-graphite">
                        <Image src={r.image} alt="" fill sizes="(min-width:768px) 33vw, 100vw" className="object-cover transition-transform duration-[1200ms] group-hover:scale-[1.04]" />
                      </div>
                    )}
                    <p className="mt-5 flex items-center justify-between text-xl font-medium group-hover:text-champagne">{r.title} <Arrow /></p>
                    {r.text && <p className="mt-2 text-sm leading-relaxed text-mist">{r.text}</p>}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <div className="border-t border-line">
        <FaqList faqs={doc.faqs} title={serviceName ? `${serviceName}: your questions` : "Your questions"} />
      </div>

      <section id="book" aria-labelledby="book-title" className="border-t border-line bg-coal">
        <div className="mx-auto grid max-w-[1600px] gap-14 px-5 py-24 md:px-10 md:py-32 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="eyebrow eyebrow-gold">Book your appointment</p>
            <h2 id="book-title" className="display display-m mt-5">Tell us what the car is doing.</h2>
            <p className="body-copy mt-6">We inspect first and give you a clear quote before any work begins. Prefer to chat? Message us on WhatsApp.</p>
            <a href={whatsappLink(whatsappText)} target="_blank" rel="noopener" className="btn btn-ghost mt-8"><WhatsApp className="h-[18px] w-[18px]" /> WhatsApp Our Experts</a>
          </div>
          <div className="lg:col-span-7 lg:col-start-6">
            <EnquiryForm defaultService={serviceName} defaultMake={defaultMake} />
          </div>
        </div>
      </section>
    </>
  );
}
