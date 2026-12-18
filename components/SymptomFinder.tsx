"use client";
import Link from "next/link";
import { useState } from "react";
import { Arrow } from "./Icons";

// Copy from the "What is Wrong With Your Car?" section of the legacy homepage.
const symptoms = [
  { title: "Dashboard warning lights", text: "Tell us which warning light appeared and whether it stays on or flashes. A diagnostic check can help find the cause.", links: [["Computer Diagnostics", "/services/computer-diagnostics-dubai/"], ["ECU Programming", "/services/car-ecu-programming-dubai/"]] },
  { title: "Electrical and starting issues", text: "If your car struggles to start, it may be a battery, alternator, starter motor or wiring problem.", links: [["Electrical Repair", "/services/car-electrical-repair-dubai/"], ["Battery Replacement", "/services/car-battery-replacement-dubai/"]] },
  { title: "Air conditioning problems", text: "If the AC blows warm air or cools only while driving, an AC inspection can help identify the problem.", links: [["Car AC Repair", "/services/car-ac-repair-dubai/"]] },
  { title: "Engine performance problems", text: "If the engine shakes at idle, loses power or makes a knocking sound, it needs inspection rather than guesswork.", links: [["Engine Repair", "/services/car-engine-repair-dubai/"], ["Transmission Repair", "/services/car-transmission-repair-dubai/"]] },
  { title: "Braking and steering concerns", text: "If the steering pulls to one side or the brakes feel different, have the car checked promptly.", links: [["Brake Service", "/services/car-brake-repair-dubai/"], ["Suspension Repair", "/services/car-suspension-repair-dubai/"], ["Wheel Alignment", "/services/wheel-alignment-dubai/"]] },
  { title: "Bodywork and paint protection", text: "Dents and damaged paint need different work from detailing, wrapping or paint protection film.", links: [["Auto Body Shop", "/services/auto-body-shop-dubai/"], ["PPF", "/services/paint-protection-film-dubai/"], ["Car Wrapping", "/services/car-wrapping-dubai/"]] },
] as const;

export default function SymptomFinder() {
  const [i, setI] = useState(0);
  const s = symptoms[i];
  return (
    <div className="grid gap-10 md:grid-cols-12">
      <div role="tablist" aria-label="Symptoms" className="flex gap-2 overflow-x-auto no-scrollbar md:col-span-5 md:flex-col md:gap-0 md:overflow-visible md:border-t md:border-line">
        {symptoms.map((x, k) => (
          <button
            key={x.title}
            role="tab"
            id={`sym-tab-${k}`}
            aria-selected={i === k}
            aria-controls="sym-panel"
            onClick={() => setI(k)}
            className={`shrink-0 rounded-full border px-4 py-2.5 text-left text-sm transition-colors md:rounded-none md:border-0 md:border-b md:border-line md:px-0 md:py-5 md:text-lg ${i === k ? "border-bone bg-bone text-ink md:bg-transparent md:text-bone" : "border-line text-silver/70 hover:text-bone"}`}
          >
            <span className="hidden md:inline tabular mr-4 text-xs text-champagne">{String(k + 1).padStart(2, "0")}</span>
            {x.title}
          </button>
        ))}
      </div>
      <div id="sym-panel" role="tabpanel" aria-labelledby={`sym-tab-${i}`} className="md:col-span-6 md:col-start-7">
        <p className="display display-m" key={s.title}>{s.title}</p>
        <p className="lede mt-6 max-w-lg">{s.text}</p>
        <p className="eyebrow mt-10">Where to start</p>
        <ul className="mt-4 flex flex-wrap gap-3">
          {s.links.map(([label, href]) => (
            <li key={href}>
              <Link href={href} className="btn btn-ghost !min-h-[2.6rem] !px-4 !text-[0.72rem]">{label} <Arrow className="h-3.5 w-3.5" /></Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
