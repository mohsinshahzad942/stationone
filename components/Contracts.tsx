"use client";
import { useState } from "react";
import Link from "next/link";
import { contractPlans, contractBenefits, aed } from "@/lib/contracts";
import { whatsappLink } from "@/lib/site";
import { Arrow, WhatsApp } from "./Icons";

const groups: [keyof typeof contractBenefits, string][] = [
  ["coverage", "Coverage"],
  ["care", "Care & presentation"],
  ["convenience", "Convenience"],
  ["savings", "Savings on extra work"],
];

export default function Contracts({ headingLevel = 2 }: { headingLevel?: 2 | 3 }) {
  const [sel, setSel] = useState(1);
  const plan = contractPlans[sel];
  const H = `h${headingLevel}` as "h2" | "h3";
  return (
    <div className="grid gap-12 lg:grid-cols-12">
      <div className="lg:col-span-5">
        <fieldset>
          <legend className="field-label">Engine size</legend>
          <div role="radiogroup" className="mt-4 grid grid-cols-5 border border-line">
            {contractPlans.map((p, i) => (
              <button
                key={p.cylinders}
                type="button"
                role="radio"
                aria-checked={sel === i}
                onClick={() => setSel(i)}
                className={`relative h-16 border-r border-line last:border-r-0 transition-colors ${sel === i ? "bg-bone text-ink" : "text-silver hover:bg-graphite"}`}
              >
                <span className="display text-2xl tabular">{p.cylinders}</span>
                <span className="block text-[0.6rem] uppercase tracking-[0.2em] opacity-70">cyl</span>
                {p.popular && <span className={`absolute -top-2.5 left-1/2 -translate-x-1/2 rounded-full px-2 py-0.5 text-[0.55rem] uppercase tracking-[0.15em] ${sel === i ? "bg-champagne text-ink" : "bg-steel text-champagne"}`}>Popular</span>}
              </button>
            ))}
          </div>
        </fieldset>

        <div className="mt-10" aria-live="polite">
          <H className="eyebrow">{plan.cylinders} cylinder contract</H>
          <p className="mt-3 flex items-baseline gap-4">
            <span className="display text-[clamp(3.2rem,7vw,5.6rem)] tabular metal-text">{aed(plan.price)}</span>
          </p>
          <p className="mt-1 text-sm text-mist">
            + VAT · <span className="line-through decoration-mist/70">{aed(plan.was)}</span> listed price · 60,000 km, no time limit
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href={`/contact/?service=Service%20Contract&plan=${plan.cylinders}#book`} className="btn btn-primary justify-between">Enquire About This Plan <Arrow /></Link>
            <a href={whatsappLink(`Hello Station One Autos, I'm interested in the ${plan.cylinders} cylinder service contract (${aed(plan.price)} + VAT). My car is: `)} target="_blank" rel="noopener" className="btn btn-ghost justify-between">
              <WhatsApp className="h-5 w-5" /> Ask on WhatsApp
            </a>
          </div>
        </div>

        <table className="mt-12 w-full text-sm">
          <caption className="sr-only">All service contract prices</caption>
          <thead>
            <tr className="text-left text-mist">
              <th scope="col" className="py-2 font-normal">Engine</th>
              <th scope="col" className="py-2 font-normal">Price (+ VAT)</th>
              <th scope="col" className="py-2 font-normal">Coverage</th>
            </tr>
          </thead>
          <tbody className="tabular">
            {contractPlans.map((p, i) => (
              <tr key={p.cylinders} className={`border-t border-line ${sel === i ? "text-bone" : "text-silver/80"}`}>
                <th scope="row" className="py-3 text-left font-medium">{p.cylinders} cylinders</th>
                <td className="py-3">{aed(p.price)}</td>
                <td className="py-3">60,000 km</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="lg:col-span-6 lg:col-start-7">
        <p className="text-sm text-mist">Every package includes the same benefits:</p>
        <div className="mt-6 grid gap-10 sm:grid-cols-2">
          {groups.map(([k, label]) => (
            <div key={k}>
              <p className="eyebrow eyebrow-gold">{label}</p>
              <ul className="mt-4 border-t border-line">
                {contractBenefits[k].map((b) => (
                  <li key={b} className="border-b border-line py-3 text-silver">{b}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="mt-10 max-w-xl text-sm leading-relaxed text-mist">
          Prices are shown excluding VAT, as published by Station One Autos. Contact the workshop to confirm vehicle eligibility, current pricing and the full terms
          before purchasing a contract.
        </p>
      </div>
    </div>
  );
}
