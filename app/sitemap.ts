import type { MetadataRoute } from "next";
import { brands, brandBySlug, services } from "@/lib/catalogue";
import { authors, blogCategories, getPosts, listPages } from "@/lib/content";
import { pageCount } from "@/lib/blog";
import { absoluteUrl } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getPosts();
  const entry = (path: string, lastModified?: string | null, priority = 0.6): MetadataRoute.Sitemap[number] => ({
    url: absoluteUrl(path),
    lastModified: lastModified ? new Date(lastModified) : undefined,
    priority,
  });
  const brandSubs = listPages(/^\/brands\/[^/]+\/[^/]+\/$/)
    .filter((p) => brandBySlug[p.url.split("/")[2]])
    .map((p) => entry(p.url, p.modified, 0.6));
  const usedCategories = Object.keys(blogCategories).filter((c) => posts.some((p) => p.category === c));
  const usedAuthors = Object.keys(authors).filter((a) => posts.some((p) => p.author?.slug === a));
  return [
    entry("/", undefined, 1),
    entry("/services/", undefined, 0.9),
    ...services.map((s) => entry(`/services/${s.slug}/`, undefined, 0.8)),
    entry("/brands/", undefined, 0.8),
    ...brands.map((b) => entry(`/brands/${b.slug}/`, undefined, 0.7)),
    ...brandSubs,
    entry("/service-contracts/", undefined, 0.8),
    entry("/about/", undefined, 0.6),
    entry("/contact/", undefined, 0.7),
    entry("/areas-we-serve/", undefined, 0.5),
    entry("/blog/", posts[0]?.modified, 0.7),
    ...Array.from({ length: pageCount() - 1 }, (_, i) => entry(`/blog/page/${i + 2}/`, undefined, 0.3)),
    ...usedCategories.map((c) => entry(`/blog/category/${c}/`, undefined, 0.4)),
    ...usedAuthors.map((a) => entry(`/author/${a}/`, undefined, 0.3)),
    ...posts.map((p) => entry(`/blog/${p.slug}/`, p.modified || p.published, 0.6)),
    entry("/privacy-policy/", undefined, 0.2),
  ];
}
