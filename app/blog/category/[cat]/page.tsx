import { notFound } from "next/navigation";
import BlogIndexView from "@/components/BlogIndexView";
import { blogCategories, getPosts } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const dynamicParams = false;
export function generateStaticParams() {
  const used = new Set(getPosts().map((p) => p.category));
  return Object.keys(blogCategories).filter((k) => used.has(k)).map((cat) => ({ cat }));
}
type Props = { params: Promise<{ cat: string }> };
export async function generateMetadata({ params }: Props) {
  const { cat } = await params;
  const c = blogCategories[cat];
  if (!c) return {};
  return pageMetadata({ title: `${c.name} | Station One Autos Journal`, description: c.description, path: `/blog/category/${cat}/` });
}
export default async function CategoryPage({ params }: Props) {
  const { cat } = await params;
  const c = blogCategories[cat];
  if (!c) notFound();
  return <BlogIndexView category={cat} crumbs={[{ name: "Journal", href: "/blog/" }, { name: c.name, href: `/blog/category/${cat}/` }]} title={c.name} intro={c.description} />;
}
