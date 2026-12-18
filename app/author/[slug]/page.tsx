import { notFound } from "next/navigation";
import BlogIndexView from "@/components/BlogIndexView";
import JsonLd from "@/components/JsonLd";
import { authors, getPosts } from "@/lib/content";
import { breadcrumbLd, pageMetadata } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site";

export const dynamicParams = false;
export function generateStaticParams() {
  return Object.keys(authors)
    .filter((slug) => getPosts().some((p) => p.author?.slug === slug))
    .map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const a = authors[slug];
  if (!a) return {};
  return pageMetadata({
    title: `${a.name} – Articles | Station One Autos Blog`,
    description: a.bio,
    path: `/author/${slug}/`,
  });
}

export default async function AuthorPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const a = authors[slug];
  if (!a) notFound();
  const posts = getPosts().filter((p) => p.author?.slug === slug);
  const crumbs = [
    { name: "Blog", href: "/blog/" },
    { name: a.name, href: `/author/${slug}/` },
  ];
  return (
    <>
      <JsonLd data={breadcrumbLd(crumbs)} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ProfilePage",
          url: absoluteUrl(`/author/${slug}/`),
          mainEntity: { "@type": "Person", name: a.name, description: a.bio },
        }}
      />
      <BlogIndexView author={slug} crumbs={crumbs} title={a.name} intro={`${a.bio} ${posts.length} articles.`} />
    </>
  );
}
