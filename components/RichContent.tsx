import Image from "next/image";
import Link from "next/link";
import type { Block, Section } from "@/lib/content";
import { Fragment, type ReactNode } from "react";

const LEGACY_HOST = /^https?:\/\/(www\.)?stationoneautos\.com/;

export function normaliseHref(href: string) {
  let h = href.replace(LEGACY_HOST, "").trim();
  if (!h.startsWith("/")) return h;
  if (h.includes("#") || h.includes("?")) return h;
  if (!h.endsWith("/") && !/\.\w{2,4}$/.test(h)) h += "/";
  return h.replace("/brands/audi-service-dubai/", "/brands/audi-repair-dubai/");
}

/** Re-applies the original in-text links (internal linking from the legacy site). */
function linkify(text: string, links?: { text: string; href: string }[]): ReactNode {
  if (!links?.length) return text;
  const parts: ReactNode[] = [];
  let rest = text;
  let key = 0;
  for (const l of links) {
    const i = rest.indexOf(l.text);
    if (i < 0) continue;
    parts.push(rest.slice(0, i));
    const href = normaliseHref(l.href);
    parts.push(
      href === "/" ? (
        <Fragment key={key++}>{l.text}</Fragment>
      ) : (
        <Link key={key++} href={href}>{l.text}</Link>
      ),
    );
    rest = rest.slice(i + l.text.length);
  }
  parts.push(rest);
  return parts;
}

function List({ b }: { b: Extract<Block, { t: "ul" | "ol" }> }) {
  const short = b.items.every((i) => i.length < 48);
  if (short && b.items.length > 5) {
    return (
      <ul className="my-6 grid grid-cols-1 gap-x-10 border-t border-line sm:grid-cols-2">
        {b.items.map((it, i) => (
          <li key={i} className="flex gap-4 border-b border-line py-3.5 text-[0.98rem] text-silver">
            <span className="tabular text-xs text-champagne/80 pt-1">{String(i + 1).padStart(2, "0")}</span>
            <span>{it}</span>
          </li>
        ))}
      </ul>
    );
  }
  const Tag = b.t;
  return (
    <Tag className="my-5 grid gap-3">
      {b.items.map((it, i) => (
        <li key={i} className="relative pl-6 text-silver leading-relaxed">
          <span aria-hidden className="absolute left-0 top-[0.72em] h-px w-3 bg-champagne" />
          {it}
        </li>
      ))}
    </Tag>
  );
}

export function Blocks({ blocks, altFallback }: { blocks: Block[]; altFallback?: string }) {
  return (
    <>
      {blocks.map((b, i) => {
        switch (b.t) {
          case "p":
            return <p key={i}>{linkify(b.x, b.links)}</p>;
          case "h2":
            return <h3 key={i}>{b.x}</h3>;
          case "h3":
            return <h3 key={i}>{b.x}</h3>;
          case "h4":
            return <h4 key={i}>{b.x}</h4>;
          case "ul":
          case "ol":
            return <List key={i} b={b} />;
          case "table":
            return (
              <div key={i} className="overflow-x-auto">
                <table>
                  <tbody>
                    {b.rows.map((r, ri) => (
                      <tr key={ri}>{r.map((c, ci) => <td key={ci}>{c}</td>)}</tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
          case "img":
            return (
              <figure key={i} className="my-8 overflow-hidden rounded-sm">
                <Image src={b.src} alt={b.alt || altFallback || ""} width={b.w} height={b.h} sizes="(min-width: 1024px) 640px, 100vw" className="h-auto w-full max-h-[620px] object-cover" />
              </figure>
            );
        }
      })}
    </>
  );
}

/**
 * Renders migrated long-form sections as an editorial spread:
 * sticky numbered heading on the left, copy on the right.
 */
export default function RichSections({ sections, altFallback, startIndex = 1 }: { sections: Section[]; altFallback?: string; startIndex?: number }) {
  return (
    <div className="divide-y divide-line border-y border-line">
      {sections.map((s, i) => (
        <section key={i} className="grid gap-6 py-14 md:grid-cols-12 md:gap-10 md:py-20">
          <div className="md:col-span-4">
            <div className="md:sticky md:top-28">
              <p className="eyebrow tabular text-champagne">{String(i + startIndex).padStart(2, "0")}</p>
              <h2 className="display display-s mt-4 max-w-[18ch]">{s.heading}</h2>
            </div>
          </div>
          <div className="prose-auto md:col-span-7 md:col-start-6 [&>*:first-child]:mt-0">
            <Blocks blocks={s.blocks} altFallback={altFallback} />
          </div>
        </section>
      ))}
    </div>
  );
}
