"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { services, serviceGroups } from "@/lib/catalogue";
import { Arrow } from "./Icons";

/** Interactive index: hover or focus a discipline to change the photograph. All links are real crawlable anchors. */
export default function ServicesShowcase() {
  const [active, setActive] = useState(0);
  const g = serviceGroups[active];
  const list = services.filter((s) => s.group === g.name);
  const img = list[0]?.image;
  return (
    <div className="grid gap-10 lg:grid-cols-12">
      <ol className="lg:col-span-5 border-t border-line">
        {serviceGroups.map((grp, i) => (
          <li key={grp.name} className="border-b border-line">
            <button
              type="button"
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              onClick={() => setActive(i)}
              aria-expanded={active === i}
              aria-controls={`svc-${i}`}
              className="group flex w-full items-baseline gap-5 py-5 text-left"
            >
              <span className={`tabular text-xs transition-colors ${active === i ? "text-champagne" : "text-mist"}`}>{String(i + 1).padStart(2, "0")}</span>
              <span className={`display text-[clamp(1.5rem,2.6vw,2.4rem)] transition-colors ${active === i ? "text-bone" : "text-silver/45 group-hover:text-silver"}`}>{grp.name}</span>
            </button>
          </li>
        ))}
      </ol>
      <div className="relative lg:col-span-7">
        <div className="relative aspect-[4/3] overflow-hidden rounded-sm bg-graphite">
          {serviceGroups.map((grp, i) => {
            const src = services.find((s) => s.group === grp.name)?.image;
            return src ? (
              <Image
                key={grp.name}
                src={src}
                alt=""
                fill
                sizes="(min-width:1024px) 55vw, 100vw"
                className={`object-cover transition-[opacity,transform] duration-[1200ms] ease-[cubic-bezier(.2,.7,.1,1)] ${i === active ? "opacity-100 scale-100" : "opacity-0 scale-105"}`}
              />
            ) : null;
          })}
          <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent" />
          <div id={`svc-${active}`} className="absolute inset-x-0 bottom-0 p-6 md:p-10">
            <p className="text-silver/90">{g.line}</p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {list.map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}/`} className="glass inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm text-bone hover:border-champagne">
                    {s.name} <Arrow className="h-3.5 w-3.5" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        {img && <span className="sr-only">Photograph from the Station One Autos workshop</span>}
      </div>
    </div>
  );
}
