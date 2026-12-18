import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { marked } from "marked";
import Breadcrumbs from "@/components/Breadcrumbs";
import { Blocks } from "@/components/RichContent";
import FaqList from "@/components/Faq";
import CtaBand from "@/components/CtaBand";
import JsonLd from "@/components/JsonLd";
import { Arrow, WhatsApp } from "@/components/Icons";
import { authors, blogCategories, getPost, getPosts, readingMinutes } from "@/lib/content";
import { articleLd, pageMetadata } from "@/lib/seo";
import { excerpt } from "@/lib/blog";
import { brandsForPost, relatedPosts, servicesForPost } from "@/lib/related";
import { whatsappLink } from "@/lib/site";

export const dynamicParams = false;
export function generateStaticParams() {
  return getPosts().map((p) => ({ slug: p.slug }));
}
type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const p = getPost(slug);
  if (!p) return {};
  return pageMetadata({ title: p.title, description: excerpt(p), path: `/blog/${slug}/`, image: p.cover?.src, type: "article", publishedTime: p.published, modifiedTime: p.modified });
}

const fmt = (d?: string | null) => (d ? new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" }) : "");

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const p = getPost(slug);
  if (!p) notFound();
  const all = getPosts();
  const cat = blogCategories[p.category];
  const author = p.author ? { slug: p.author.slug, name: authors[p.author.slug]?.name || p.author.name } : null;
  const svc = servicesForPost(p);
  const brs = brandsForPost(p);
  const rel = relatedPosts(p, all);
  const title = p.h1 || p.title;
  const html = p.markdown ? await marked.parse(p.markdown) : null;

  return (
    <>
      <article>
        <header className="border-b border-line pt-28 md:pt-36">
          <div className="mx-auto max-w-[1600px] px-5 md:px-10">
            <Breadcrumbs items={[{ name: "Journal", href: "/blog/" }, ...(cat ? [{ name: cat.name, href: `/blog/category/${p.category}/` }] : []), { name: title, href: `/blog/${slug}/` }]} />
            <div className="mt-12 grid gap-10 pb-14 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <p className="eyebrow eyebrow-gold">{cat?.name || "Journal"}</p>
                <h1 className={`display mt-5 ${title.length > 48 ? "display-m" : "display-l"}`}>{title}</h1>
              </div>
              <dl className="grid grid-cols-2 gap-6 self-end text-sm lg:col-span-3 lg:col-start-10 lg:grid-cols-1">
                {author && (
                  <div>
                    <dt className="text-mist">Written by</dt>
                    <dd className="mt-1"><Link href={`/author/${author.slug}/`} className="hover:text-champagne">{author.name}</Link></dd>
                  </div>
                )}
                <div>
                  <dt className="text-mist">Published</dt>
                  <dd className="mt-1"><time dateTime={p.published || undefined}>{fmt(p.published)}</time></dd>
                </div>
                {p.modified && p.modified.slice(0, 10) !== p.published?.slice(0, 10) && (
                  <div>
                    <dt className="text-mist">Updated</dt>
                    <dd className="mt-1"><time dateTime={p.modified}>{fmt(p.modified)}</time></dd>
                  </div>
                )}
                <div>
                  <dt className="text-mist">Reading time</dt>
                  <dd className="mt-1">{readingMinutes(p)} min</dd>
                </div>
              </dl>
            </div>
          </div>
          {p.cover && (
            <div className="relative mx-3 mb-3 aspect-[16/9] overflow-hidden md:mx-4 md:mb-4 md:aspect-[21/9]">
              <Image src={p.cover.src} alt={p.cover.alt || title} fill priority sizes="100vw" className="object-cover" />
            </div>
          )}
        </header>

        <div className="mx-auto grid max-w-[1600px] gap-14 px-5 py-16 md:px-10 md:py-24 lg:grid-cols-12">
          <div className="prose-auto lg:col-span-7 lg:col-start-2 [&>*:first-child]:mt-0">
            {html ? (
              <div dangerouslySetInnerHTML={{ __html: html }} />
            ) : (
              <>
                <Blocks blocks={p.intro} altFallback={title} />
                {p.sections.map((s, i) => (
                  <section key={i}>
                    <h2>{s.heading}</h2>
                    <Blocks blocks={s.blocks} altFallback={title} />
                  </section>
                ))}
              </>
            )}
          </div>
          <aside className="lg:col-span-3 lg:col-start-10">
            <div className="grid gap-10 lg:sticky lg:top-28">
              <div className="border border-line p-6">
                <p className="eyebrow eyebrow-gold">Need this looked at?</p>
                <p className="mt-3 text-silver">Book an inspection at our Al Quoz workshop. We&apos;ll explain what we find before any work begins.</p>
                <div className="mt-6 grid gap-2">
                  <Link href="/contact/#book" className="btn btn-primary justify-between !min-h-[2.75rem]">Book Appointment <Arrow /></Link>
                  <a href={whatsappLink(`Hello Station One Autos, I read "${title}" and would like advice about my car.`)} target="_blank" rel="noopener" className="btn btn-ghost justify-between !min-h-[2.75rem]">WhatsApp <WhatsApp className="h-4 w-4" /></a>
                </div>
              </div>
              {(svc.length > 0 || brs.length > 0) && (
                <nav aria-label="Related services">
                  <p className="eyebrow">Related services</p>
                  <ul className="mt-4 border-t border-line text-sm">
                    {svc.map((s) => (
                      <li key={s.slug} className="border-b border-line"><Link href={`/services/${s.slug}/`} className="flex justify-between py-3 text-silver hover:text-bone">{s.name} <Arrow className="h-3.5 w-3.5" /></Link></li>
                    ))}
                    {brs.map((b) => (
                      <li key={b.slug} className="border-b border-line"><Link href={`/brands/${b.slug}/`} className="flex justify-between py-3 text-silver hover:text-bone">{b.name} service &amp; repair <Arrow className="h-3.5 w-3.5" /></Link></li>
                    ))}
                  </ul>
                </nav>
              )}
            </div>
          </aside>
        </div>
      </article>

      <div className="border-t border-line">
        <FaqList faqs={p.faqs} title="Quick answers" />
      </div>

      <section aria-labelledby="more" className="border-t border-line bg-coal">
        <div className="mx-auto max-w-[1600px] px-5 py-20 md:px-10 md:py-28">
          <h2 id="more" className="display display-m">Related articles</h2>
          <ul className="mt-12 grid gap-10 md:grid-cols-3">
            {rel.map((r) => (
              <li key={r.slug}>
                <Link href={`/blog/${r.slug}/`} className="group block">
                  <div className="relative aspect-[16/10] overflow-hidden rounded-sm bg-graphite">
                    {r.cover && <Image src={r.cover.src} alt={r.cover.alt || r.title} fill sizes="(min-width:768px) 33vw, 100vw" className="object-cover transition-transform duration-[1200ms] group-hover:scale-[1.04]" />}
                  </div>
                  <h3 className="mt-5 text-lg font-medium leading-snug group-hover:text-champagne">{r.h1 || r.title}</h3>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CtaBand />
      <JsonLd data={articleLd({ title, description: excerpt(p), path: `/blog/${slug}/`, image: p.cover?.src, published: p.published, modified: p.modified, author })} />
    </>
  );
}
