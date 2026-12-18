#!/usr/bin/env node
// Crawls a running build (default http://localhost:3000) and checks every internal page:
// HTTP status, broken internal links and images, one H1, unique <title> and meta description,
// canonical tag, JSON-LD that parses, and that every URL from the old site resolves (200 or 301 → 200).
// Usage: npm run build && npm start & node scripts/check-site.mjs [baseUrl]
import fs from "node:fs";

const BASE = (process.argv[2] || "http://localhost:3000").replace(/\/$/, "");
const inventory = JSON.parse(fs.readFileSync(new URL("../docs/audit/url-inventory.json", import.meta.url)));
const seen = new Map();
const queue = ["/", "/sitemap.xml", "/robots.txt"];
const problems = [];
const titles = new Map();
const descs = new Map();
const assets = new Set();

const attr = (tag, name) => tag.match(new RegExp(`${name}="([^"]*)"`))?.[1];
const decode = (s) => s.replace(/&amp;/g, "&").replace(/&#x27;/g, "'").replace(/&quot;/g, '"');

async function check(path) {
  const res = await fetch(BASE + path, { redirect: "manual" });
  seen.set(path, res.status);
  if (res.status >= 300 && res.status < 400) {
    const loc = new URL(res.headers.get("location"), BASE + path);
    if (loc.origin === new URL(BASE).origin && !seen.has(loc.pathname)) queue.push(loc.pathname);
    return;
  }
  if (res.status !== 200) return problems.push(`${res.status} ${path}`);
  const type = res.headers.get("content-type") || "";
  const body = await res.text();
  if (path === "/sitemap.xml") {
    for (const m of body.matchAll(/<loc>([^<]+)<\/loc>/g)) {
      const u = new URL(m[1]);
      if (!seen.has(u.pathname)) queue.push(u.pathname);
    }
    return;
  }
  if (!type.includes("text/html")) return;
  const h1s = (body.match(/<h1[\s>]/g) || []).length;
  if (h1s !== 1) problems.push(`${h1s} H1 tags on ${path}`);
  const title = decode(body.match(/<title>([^<]*)<\/title>/)?.[1] || "");
  const desc = decode(attr(body.match(/<meta name="description"[^>]*>/)?.[0] || "", "content") || "");
  const canonical = attr(body.match(/<link rel="canonical"[^>]*>/)?.[0] || "", "href");
  const noindex = /<meta name="robots" content="[^"]*noindex/.test(body);
  if (!noindex) {
    if (!title) problems.push(`missing title ${path}`);
    if (!desc) problems.push(`missing description ${path}`);
    if (!canonical) problems.push(`missing canonical ${path}`);
    else if (new URL(canonical).pathname !== path) problems.push(`canonical ${canonical} on ${path}`);
    titles.set(title, [...(titles.get(title) || []), path]);
    descs.set(desc, [...(descs.get(desc) || []), path]);
  }
  for (const m of body.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)) {
    try { JSON.parse(m[1]); } catch { problems.push(`invalid JSON-LD on ${path}`); }
  }
  for (const m of body.matchAll(/<a [^>]*href="([^"]+)"/g)) {
    const href = decode(m[1]);
    if (/^(mailto:|tel:|https?:\/\/(?!localhost)|#)/.test(href)) continue;
    const u = new URL(href, BASE + path);
    if (u.origin !== new URL(BASE).origin) continue;
    if (!seen.has(u.pathname) && !queue.includes(u.pathname)) queue.push(u.pathname);
  }
  for (const m of body.matchAll(/<img [^>]*src="([^"]+)"/g)) assets.add(decode(m[1]));
  for (const m of body.matchAll(/<img [^>]*alt=(?!")/g)) problems.push(`img without alt on ${path}`);
}

while (queue.length) {
  const batch = queue.splice(0, 8).filter((p) => !seen.has(p));
  await Promise.all(batch.map((p) => check(p).catch((e) => problems.push(`fetch failed ${p}: ${e.message}`))));
}
for (const a of assets) {
  if (!a.startsWith("/")) continue;
  const r = await fetch(BASE + a, { method: "GET" });
  if (r.status !== 200) problems.push(`${r.status} image ${a}`);
}
// Every URL from the old site must still resolve.
for (const { url } of inventory) {
  const r = await fetch(BASE + url, { redirect: "follow" });
  if (r.status !== 200) problems.push(`old URL ${url} → ${r.status}`);
}
for (const [t, ps] of titles) if (ps.length > 1) problems.push(`duplicate title "${t}" on ${ps.join(", ")}`);
for (const [d, ps] of descs) if (ps.length > 1) problems.push(`duplicate description on ${ps.join(", ")}`);

const ok = [...seen.values()].filter((s) => s === 200).length;
console.log(`Checked ${seen.size} URLs (${ok} pages 200), ${assets.size} images, ${inventory.length} legacy URLs.`);
console.log(problems.length ? problems.join("\n") : "No problems found.");
process.exit(problems.length ? 1 : 0);
