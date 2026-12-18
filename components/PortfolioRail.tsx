"use client";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { portfolio } from "@/lib/catalogue";
import { Arrow } from "./Icons";

export default function PortfolioRail() {
  const rail = useRef<HTMLUListElement>(null);
  const by = (dir: number) => rail.current?.scrollBy({ left: dir * rail.current.clientWidth * 0.8, behavior: "smooth" });
  return (
    <div>
      <div className="mx-auto flex max-w-[1600px] items-center justify-end gap-2 px-5 md:px-10">
        <button type="button" onClick={() => by(-1)} className="grid h-12 w-12 place-items-center rounded-full border border-line hover:border-champagne" aria-label="Previous vehicles">
          <Arrow className="h-4 w-4 rotate-180" />
        </button>
        <button type="button" onClick={() => by(1)} className="grid h-12 w-12 place-items-center rounded-full border border-line hover:border-champagne" aria-label="Next vehicles">
          <Arrow className="h-4 w-4" />
        </button>
      </div>
      <ul ref={rail} className="no-scrollbar mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-pl-5 px-5 pb-4 md:gap-6 md:scroll-pl-10 md:px-10">
        {portfolio.map((v, i) => (
          <li key={v.src} className={`snap-start shrink-0 ${i % 3 === 0 ? "w-[78vw] md:w-[38vw]" : "w-[66vw] md:w-[26vw]"}`}>
            <Link href={`/brands/${v.brand}/`} className="group block">
              <figure>
                <div className="relative aspect-[3/4] overflow-hidden rounded-sm bg-graphite">
                  <Image
                    src={v.src}
                    alt={`${v.year ? v.year + " " : ""}${v.make} ${v.model} at the Station One Autos workshop in Al Quoz, Dubai`}
                    fill
                    sizes="(min-width:768px) 38vw, 78vw"
                    className="object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(.2,.7,.1,1)] group-hover:scale-[1.04]"
                  />
                </div>
                <figcaption className="mt-4 flex items-baseline justify-between gap-4">
                  <span>
                    <span className="block text-xs uppercase tracking-[0.2em] text-mist">{v.make}</span>
                    <span className="display text-xl">{v.model}</span>
                  </span>
                  {v.year && <span className="tabular text-sm text-mist">{v.year}</span>}
                </figcaption>
              </figure>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
