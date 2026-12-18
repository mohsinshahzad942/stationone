import { getPosts, blogCategories, type PostDoc } from "./content";
import type { PostCard } from "@/components/BlogList";

export const PER_PAGE = 12;

export function excerpt(p: PostDoc) {
  if (p.description && !/^last updated/i.test(p.description)) return p.description;
  const first = p.intro.find((b) => b.t === "p") as { x: string } | undefined;
  return (first?.x || "").slice(0, 180);
}

export function toCard(p: PostDoc): PostCard {
  return {
    slug: p.slug,
    title: p.h1 || p.title,
    excerpt: excerpt(p),
    date: p.published || null,
    category: p.category,
    categoryName: blogCategories[p.category]?.name || "Journal",
    cover: p.cover ? { src: p.cover.src, alt: p.cover.alt || p.h1 || p.title } : null,
  };
}

export function pageCount() {
  return Math.max(1, Math.ceil(getPosts().length / PER_PAGE));
}
