import "server-only";
import fs from "node:fs";
import path from "node:path";

export type Img = { src: string; w: number; h: number; alt: string };
export type Block =
  | { t: "p"; x: string; links?: { text: string; href: string }[] }
  | { t: "h2" | "h3" | "h4"; x: string }
  | { t: "ul" | "ol"; items: string[] }
  | { t: "table"; rows: string[][] }
  | ({ t: "img" } & Img);
export type Section = { heading: string; blocks: Block[] };
export type Faq = { q: string; a: string };

export type PageDoc = {
  url: string;
  kind: string;
  title: string;
  description: string;
  published?: string | null;
  modified?: string | null;
  h1: string | null;
  intro: Block[];
  sections: Section[];
  faqs: Faq[];
  images: Img[];
  ogImage?: Img | null;
};

export type PostDoc = PageDoc & {
  slug: string;
  author: { slug: string; name: string } | null;
  category: string;
  cover?: Img | null;
  /** Markdown body for posts authored after the migration (optional). */
  markdown?: string;
};

const CONTENT = path.join(process.cwd(), "content");

const cache = new Map<string, unknown>();
function readJson<T>(file: string): T {
  if (cache.has(file)) return cache.get(file) as T;
  const data = JSON.parse(fs.readFileSync(file, "utf8")) as T;
  cache.set(file, data);
  return data;
}

export function pageKey(url: string) {
  return url === "/" ? "home" : url.replace(/^\/|\/$/g, "").replace(/\//g, "__");
}

/**
 * Editorial fixes applied on top of the migrated copy, so the source JSON stays a faithful record
 * of the old site. Each rule is listed in docs/CONTENT-ISSUES.md.
 * - Undated "50% off / limited period" promotions are not published until the workshop confirms
 *   them; the checklist under them is kept with a neutral heading.
 * - An unverified repair-warranty claim is removed.
 */
const PROMO = /(50% off|limited time offer|exclusive offers\s*[–-]\s*limited period discounted prices)/i;
/** Leftover drafting notes that the importer's placeholder cleanup did not catch. */
const DRAFT_NOTE = /\s*same-day\/X days for common repairs, if this is a genuine differentiator\.?"?/gi;
const UNVERIFIED = /3-month \/ 5,000\s?km warranty/i;
function promoHeading(text: string, next: () => number) {
  const brand = text.match(/^(.+?) Exclusive Offers/i)?.[1];
  if (brand) return `${brand} service packages`;
  const owners = text.match(/^(.+?) Owners in Dubai/i)?.[1];
  if (owners) return `${owners} minor service in Dubai`;
  return next() === 0 ? "What a minor service covers" : "What a major service covers";
}
function editorial(doc: PageDoc): PageDoc {
  let n = 0;
  const fixBlocks = (blocks: Block[]) => {
    const out: Block[] = [];
    for (let i = 0; i < blocks.length; i++) {
      let b = blocks[i] as Block & { x?: string };
      if (b.x && DRAFT_NOTE.test(b.x)) b = { ...b, x: b.x.replace(DRAFT_NOTE, "") };
      if (b.x && UNVERIFIED.test(b.x)) {
        const prev = out[out.length - 1] as Block & { t: string; x?: string };
        if (prev && /^h[2-4]$/.test(prev.t) && /warranty/i.test(prev.x || "")) out.pop();
        continue;
      }
      if (b.x && /^h[2-4]$/.test(b.t) && PROMO.test(b.x)) {
        out.push({ ...b, x: promoHeading(b.x, () => n++) } as Block);
        continue;
      }
      out.push(b);
    }
    return out;
  };
  return {
    ...doc,
    intro: fixBlocks(doc.intro),
    sections: doc.sections.map((s) => ({
      heading: PROMO.test(s.heading) ? promoHeading(s.heading, () => n++) : s.heading,
      blocks: fixBlocks(s.blocks),
    })),
  };
}

export function getPage(url: string): PageDoc | null {
  const file = path.join(CONTENT, "pages", `${pageKey(url)}.json`);
  if (!fs.existsSync(file)) return null;
  return editorial(readJson<PageDoc>(file));
}

export function listPages(prefixRe: RegExp): PageDoc[] {
  const dir = path.join(CONTENT, "pages");
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".json"))
    .map((f) => editorial(readJson<PageDoc>(path.join(dir, f))))
    .filter((p) => prefixRe.test(p.url));
}

/* --------------------------------------------------------------------------
 * Blog. Posts live in /content/blog as either:
 *   - <slug>.json  (migrated from WordPress, block format), or
 *   - <slug>.md    (new posts: YAML-like front matter + Markdown body).
 * Adding a file publishes a post; no application code changes are needed.
 * ------------------------------------------------------------------------ */
function parseFrontMatter(raw: string): { data: Record<string, string>; body: string } {
  const m = raw.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!m) return { data: {}, body: raw };
  const data: Record<string, string> = {};
  for (const line of m[1].split("\n")) {
    const i = line.indexOf(":");
    if (i > 0) data[line.slice(0, i).trim()] = line.slice(i + 1).trim().replace(/^"|"$/g, "");
  }
  return { data, body: m[2] };
}

let postsCache: PostDoc[] | null = null;
export function getPosts(): PostDoc[] {
  if (postsCache) return postsCache;
  const dir = path.join(CONTENT, "blog");
  const posts: PostDoc[] = [];
  for (const f of fs.readdirSync(dir)) {
    const file = path.join(dir, f);
    if (f.endsWith(".json")) posts.push(editorial(readJson<PostDoc>(file)) as PostDoc);
    else if (f.endsWith(".md")) {
      const { data, body } = parseFrontMatter(fs.readFileSync(file, "utf8"));
      if (data.draft === "true") continue;
      const slug = f.replace(/\.md$/, "");
      posts.push({
        url: `/blog/${slug}/`,
        kind: "blog",
        slug,
        title: data.title || slug,
        description: data.description || "",
        published: data.date || null,
        modified: data.updated || data.date || null,
        h1: data.title || slug,
        intro: [],
        sections: [],
        faqs: [],
        images: [],
        author: data.author ? { slug: data.authorSlug || "station-one-autos", name: data.author } : null,
        category: data.category || "auto-repair-maintenance",
        cover: data.cover ? { src: data.cover, w: 1600, h: 900, alt: data.coverAlt || data.title || "" } : null,
        markdown: body,
      });
    }
  }
  posts.sort((a, b) => (b.published || "").localeCompare(a.published || ""));
  postsCache = posts;
  return posts;
}

export function getPost(slug: string) {
  return getPosts().find((p) => p.slug === slug) || null;
}

export const blogCategories: Record<string, { name: string; description: string }> = {
  "auto-repair-maintenance": {
    name: "Auto Repair & Maintenance",
    description: "Repair guides, maintenance schedules and cost explainers written by the Station One Autos workshop team in Al Quoz, Dubai.",
  },
  "rolls-royce": {
    name: "Rolls-Royce Guides",
    description: "Rolls-Royce faults explained by our Al Quoz workshop: air suspension, oil and coolant leaks, warning messages and what repairs involve.",
  },
  "land-rover": {
    name: "Land Rover & Range Rover Guides",
    description: "Land Rover and Range Rover guides for Dubai owners: service intervals, warning lights, air suspension, leaks, overheating and running costs.",
  },
  "mercedes-benz": {
    name: "Mercedes-Benz Guides",
    description: "Common Mercedes-Benz problems and repair costs in Dubai: engine, transmission, electrical, AC, brakes, suspension and cooling.",
  },
  "car-care-tips": {
    name: "Car Care Tips",
    description: "Practical car care advice for Dubai drivers, from heat and dust to batteries, AC and tyres.",
  },
};

export const authors: Record<string, { name: string; bio: string }> = {
  hamdan7878: {
    name: "Hamdan",
    bio: "Writes cost guides and model-specific maintenance articles for the Station One Autos workshop in Al Quoz, Dubai.",
  },
  ibrar: {
    name: "Ibrar Ibrahim",
    bio: "Writes about common faults and repairs on luxury and premium vehicles for the Station One Autos blog.",
  },
  amir: {
    name: "Automotive Expert",
    bio: "Station One Autos workshop contributor covering luxury-vehicle faults, diagnostics and repair options.",
  },
  "station-one-autos": {
    name: "Station One Autos",
    bio: "The Station One Autos workshop team in Al Quoz Industrial Area 1, Dubai.",
  },
};

export function plainText(blocks: Block[]) {
  return blocks
    .map((b) => ("x" in b ? b.x : "items" in b ? b.items.join(". ") : ""))
    .filter(Boolean)
    .join(" ");
}

export function readingMinutes(p: PageDoc | PostDoc) {
  const text = plainText(p.intro) + " " + p.sections.map((s) => plainText(s.blocks)).join(" ") + ((p as PostDoc).markdown || "");
  return Math.max(2, Math.round(text.split(/\s+/).length / 220));
}
