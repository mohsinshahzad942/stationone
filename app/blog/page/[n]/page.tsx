import { notFound } from "next/navigation";
import BlogIndexView from "@/components/BlogIndexView";
import { pageMetadata } from "@/lib/seo";
import { pageCount } from "@/lib/blog";

export const dynamicParams = false;
export function generateStaticParams() {
  return Array.from({ length: Math.max(0, pageCount() - 1) }, (_, i) => ({ n: String(i + 2) }));
}
type Props = { params: Promise<{ n: string }> };
export async function generateMetadata({ params }: Props) {
  const { n } = await params;
  return pageMetadata({ title: `Car Care Journal – Page ${n} | Station One Autos`, description: `Older repair guides and car care articles from the Station One Autos workshop in Dubai, page ${n}.`, path: `/blog/page/${n}/` });
}
export default async function BlogPaged({ params }: Props) {
  const { n } = await params;
  const page = Number(n);
  if (!page || page < 2 || page > pageCount()) notFound();
  return <BlogIndexView page={page} crumbs={[{ name: "Journal", href: "/blog/" }, { name: `Page ${page}`, href: `/blog/page/${page}/` }]} title="The workshop journal" intro={`Page ${page} of our repair guides and car care articles.`} />;
}
