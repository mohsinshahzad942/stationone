"use client";
import { useState } from "react";
import { business, fullAddress } from "@/lib/site";
import { Pin } from "./Icons";

/** Click-to-load Google Map: no third-party requests until the visitor asks for the map. */
export default function MapEmbed({ className = "" }: { className?: string }) {
  const [on, setOn] = useState(false);
  return (
    <div className={`relative overflow-hidden rounded-sm border border-line bg-graphite ${className}`}>
      {on ? (
        <iframe title={`Map showing ${business.name}, ${fullAddress}`} src={business.mapsEmbed} className="absolute inset-0 h-full w-full grayscale-[0.6] invert-[0.92] hue-rotate-180" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
      ) : (
        <div className="absolute inset-0 grid place-items-center p-8 text-center">
          <div aria-hidden className="absolute inset-0 opacity-40" style={{ backgroundImage: "linear-gradient(rgba(255,255,255,.05) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.05) 1px,transparent 1px)", backgroundSize: "48px 48px" }} />
          <div className="relative">
            <Pin className="mx-auto h-8 w-8 text-champagne" />
            <p className="mt-4 text-silver">{fullAddress}</p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <button type="button" onClick={() => setOn(true)} className="btn btn-ghost !min-h-[2.6rem]">Show map</button>
              <a href={business.mapsUrl} target="_blank" rel="noopener" className="btn btn-primary !min-h-[2.6rem]">Get directions</a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
