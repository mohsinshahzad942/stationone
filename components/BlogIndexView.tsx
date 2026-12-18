import Link from "next/link";
import Breadcrumbs, { type Crumb } from "./Breadcrumbs";
import BlogList from "./BlogList";
import CtaBand from "./CtaBand";
import { blogCategories, getPosts } from "@/lib/content";
import { toCard, PER_PAGE, pageCount } from "@/lib/blog";

export default function BlogIndexView({ page = 1, category, author, crumbs, title, intro }: { page?: number; category?: string; author?: string; crumbs: Crumb[]; title: string; intro: string }) {
  const all = getPosts();
  const filtered = category || author;
  const pool = all.filter((p) => (!category || p.category === category) && (!author || p.author?.slug === author));
  const pages = filtered ? 1 : pageCount();
  const list = filtered ? pool : pool.slice((page - 1) * PER_PAGE, page * PER_PAGE);
  return (
    <>
      <section className="border-b border-line pt-28 md:pt-36">
        <div className="mx-auto max-w-[1600px] px-5 pb-16 md:px-10">
          <Breadcrumbs items={crumbs} />
          <h1 className="display display-xl mt-12 max-w-[14ch]">{title}</h1>
          <p className="lede mt-8 max-w-2xl">{intro}</p>
          <nav aria-label="Categories" className="mt-10">
            <ul className="flex flex-wrap gap-2">
              <li><Link href="/blog/" aria-current={!category ? "page" : undefined} className={`chip ${!category ? "bg-bone text-ink border-bone" : ""}`}>All</Link></li>
              {Object.entries(blogCategories).map(([k, c]) => (
                <li key={k}><Link href={`/blog/category/${k}/`} aria-current={category === k ? "page" : undefined} className={`chip ${category === k ? "bg-bone text-ink border-bone" : ""}`}>{c.name}</Link></li>
              ))}
            </ul>
          </nav>
        </div>
      </section>
      <div className="mx-auto max-w-[1600px] px-5 py-16 md:px-10 md:py-24">
        <BlogList posts={list.map(toCard)} all={all.map(toCard)} />
        {pages > 1 && (
          <nav aria-label="Pagination" className="mt-20 flex items-center justify-between border-t border-line pt-8 text-sm">
            {page > 1 ? <Link rel="prev" href={page === 2 ? "/blog/" : `/blog/page/${page - 1}/`} className="link-line uppercase tracking-[0.18em]">Newer articles</Link> : <span />}
            <span className="tabular text-mist">Page {page} of {pages}</span>
            {page < pages ? <Link rel="next" href={`/blog/page/${page + 1}/`} className="link-line uppercase tracking-[0.18em]">Older articles</Link> : <span />}
          </nav>
        )}
      </div>
      <CtaBand />
    </>
  );
}
