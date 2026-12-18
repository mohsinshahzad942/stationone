"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Arrow } from "../Icons";
import { zones } from "./zones";

/**
 * Homepage section: a real customer car photographed in the workshop, with a hotspot on each
 * area of the car. The zone list beside it is the keyboard and screen-reader route to the same links.
 */
export default function Showroom() {
  const [selected, setSelected] = useState<string>(zones[0].id);
  const zone = zones.find((z) => z.id === selected) ?? zones[0];

  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
      <div className="relative lg:col-span-8">
        <div className="hud-corners relative aspect-[1800/774] overflow-hidden rounded-sm border border-line bg-ink">
          <Image
            src="/media/mclaren-570s-2018-station-one-autos-3.webp"
            alt="White McLaren 570S side profile in the Station One Autos workshop, Al Quoz"
            fill
            sizes="(min-width:1024px) 66vw, 100vw"
            className="object-cover"
          />
          <div aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />
          <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-ink/85 to-transparent md:h-20" />
          <div aria-hidden className="hud-grid pointer-events-none absolute inset-0 opacity-40" />
          {zones.map((z, i) => {
            const on = z.id === selected;
            return (
              <button
                key={z.id}
                type="button"
                tabIndex={-1}
                aria-hidden
                onClick={() => setSelected(z.id)}
                style={{ left: `${z.at[0]}%`, top: `${z.at[1]}%` }}
                className="group absolute -translate-x-1/2 -translate-y-1/2"
              >
                <span className={`absolute inset-0 rounded-full ${on ? "animate-ping bg-champagne/40" : ""}`} />
                <span
                  className={`relative flex h-7 w-7 items-center justify-center rounded-full border text-[0.7rem] font-medium backdrop-blur transition-all md:h-9 md:w-9 md:text-xs ${
                    on
                      ? "border-champagne bg-champagne text-ink shadow-[0_0_24px_rgba(77,141,255,.8)]"
                      : "border-white/60 bg-ink/50 text-bone group-hover:border-champagne group-hover:text-champagne"
                  }`}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span
                  className={`mono pointer-events-none absolute left-1/2 top-full mt-2 hidden -translate-x-1/2 whitespace-nowrap rounded-sm bg-ink/80 px-2 py-1 text-[0.62rem] uppercase tracking-[0.18em] transition-opacity md:block ${
                    on ? "text-glow opacity-100" : "text-bone opacity-0 group-hover:opacity-100"
                  }`}
                >
                  {z.label}
                </span>
              </button>
            );
          })}
          <div className="mono pointer-events-none absolute inset-x-0 top-0 flex items-center justify-between p-3 text-[0.6rem] uppercase tracking-[0.2em] text-silver md:p-5 md:text-[0.68rem]">
            <span className="flex items-center gap-2">
              <span aria-hidden className="h-1.5 w-1.5 animate-pulse rounded-full bg-champagne" />
              McLaren 570S · real customer car
            </span>
            <span className="hidden sm:inline">Tap a number</span>
          </div>
        </div>
      </div>

      <div className="flex flex-col lg:col-span-4">
        <ul role="tablist" aria-label="Areas of the car" className="border-t border-line">
          {zones.map((z, i) => (
            <li key={z.id} role="presentation" className="border-b border-line">
              <button
                type="button"
                role="tab"
                aria-selected={selected === z.id}
                aria-controls="showroom-panel"
                onClick={() => setSelected(z.id)}
                className={`flex w-full items-center gap-4 py-4 text-left transition-colors ${selected === z.id ? "text-bone" : "text-mist hover:text-silver"}`}
              >
                <span className="tabular mono text-xs text-champagne/80">{String(i + 1).padStart(2, "0")}</span>
                <span className="text-lg font-medium">{z.label}</span>
              </button>
            </li>
          ))}
        </ul>
        <div id="showroom-panel" role="tabpanel" aria-live="polite" className="mt-8">
          <p className="body-copy">{zone.text}</p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {zone.services.map((s) => (
              <li key={s.href}>
                <Link href={s.href} className="chip inline-flex items-center gap-2 hover:border-champagne hover:text-champagne">
                  {s.name} <Arrow className="h-3.5 w-3.5" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
