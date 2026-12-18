import { services, brands } from "./catalogue";
import type { PostDoc } from "./content";

const serviceKeywords: Record<string, RegExp> = {
  "car-ac-repair-dubai": /\bac\b|air con|cooling/i,
  "car-battery-replacement-dubai": /battery/i,
  "car-transmission-repair-dubai": /transmission|gearbox/i,
  "car-suspension-repair-dubai": /suspension|ride|sagging|bouncy|steering/i,
  "car-engine-repair-dubai": /engine|oil leak|overheat|coolant/i,
  "car-brake-repair-dubai": /brake/i,
  "car-electrical-repair-dubai": /electrical|warning light|dashboard/i,
  "car-service-dubai": /service|maintenance|schedule/i,
  "car-wrapping-dubai": /wrap/i,
  "car-towing-dubai": /tow/i,
  "jump-start-car-dubai": /jump/i,
  "car-lockout-dubai": /lockout|locked/i,
  "car-detailing-dubai": /detailing/i,
  "computer-diagnostics-dubai": /check engine|diagnos|warning/i,
};

export function servicesForPost(p: PostDoc) {
  const t = `${p.title} ${p.h1}`;
  return services.filter((s) => serviceKeywords[s.slug]?.test(t)).slice(0, 3);
}

export function brandsForPost(p: PostDoc) {
  const t = `${p.title} ${p.h1}`.toLowerCase();
  return brands.filter((b) => t.includes(b.name.toLowerCase()) || (b.name === "Mercedes-Benz" && t.includes("mercedes")) || (b.name === "Rolls-Royce" && /rolls.?royce/.test(t)));
}

export function relatedPosts(p: PostDoc, all: PostDoc[], n = 3) {
  const words = new Set(`${p.title}`.toLowerCase().split(/\W+/).filter((w) => w.length > 3));
  return all
    .filter((x) => x.slug !== p.slug)
    .map((x) => ({ x, score: x.title.toLowerCase().split(/\W+/).filter((w) => words.has(w)).length + (x.category === p.category ? 0.5 : 0) }))
    .sort((a, b) => b.score - a.score)
    .slice(0, n)
    .map((r) => r.x);
}
