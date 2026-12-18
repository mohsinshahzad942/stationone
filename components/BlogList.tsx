"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";

export type PostCard = { slug: string; title: string; excerpt: string; date: string | null; category: string; categoryName: string; cover?: { src: string; alt: string } | null };

const fmt = (d: string | null) => (d ? new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }) : "");

export default function BlogList({ posts, all }: { posts: PostCard[]; all: PostCard[] }) {
  const [q, setQ] = useState("");
  useEffect(() => {
    const p = new URLSearchParams(window.location.search).get("q");
    if (p) setQ(p);
  }, []);
  const shown = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return posts;
    return all.filter((p) => `${p.title} ${p.excerpt} ${p.categoryName}`.toLowerCase().includes(s));
  }, [q, posts, all]);
  return (
    <div>
      <div role="search" className="max-w-xl">
        <label htmlFor="blog-q" className="field-label">Search the journal</label>
        <input id="blog-q" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="e.g. Land Rover, AC, battery, service cost" className="field mt-2 text-lg" />
        <p aria-live="polite" className="mt-3 text-sm text-mist">{q ? `${shown.length} article${shown.length === 1 ? "" : "s"} found` : ""}</p>
      </div>
      <ul className="mt-12 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((p) => (
          <li key={p.slug}>
            <Link href={`/blog/${p.slug}/`} className="group block">
              <div className="relative aspect-[16/10] overflow-hidden rounded-sm bg-graphite">
                {p.cover && <Image src={p.cover.src} alt={p.cover.alt} fill sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" className="object-cover transition-transform duration-[1200ms] group-hover:scale-[1.04]" />}
              </div>
              <p className="mt-5 text-xs uppercase tracking-[0.18em] text-mist">{p.categoryName} · {fmt(p.date)}</p>
              <h2 className="mt-2 text-xl font-medium leading-snug group-hover:text-champagne">{p.title}</h2>
              <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-mist">{p.excerpt}</p>
            </Link>
          </li>
        ))}
      </ul>
      {q && !shown.length && <p className="mt-10 text-silver">No articles match “{q}”. Try a make or a symptom, or ask us on WhatsApp.</p>}
    </div>
  );
}
