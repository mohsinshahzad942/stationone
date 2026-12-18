import Link from "next/link";
import JsonLd from "./JsonLd";
import { breadcrumbLd } from "@/lib/seo";

export type Crumb = { name: string; href: string };

export default function Breadcrumbs({ items, className = "" }: { items: Crumb[]; className?: string }) {
  const all = [{ name: "Home", href: "/" }, ...items];
  return (
    <>
      <nav aria-label="Breadcrumb" className={`text-[0.72rem] tracking-[0.18em] uppercase text-mist ${className}`}>
        <ol className="flex flex-wrap items-center gap-x-3 gap-y-1">
          {all.map((c, i) => (
            <li key={c.href} className="flex items-center gap-3">
              {i > 0 && <span aria-hidden className="text-steel">/</span>}
              {i === all.length - 1 ? (
                <span aria-current="page" className="text-silver">{c.name}</span>
              ) : (
                <Link href={c.href} className="hover:text-bone transition-colors">{c.name}</Link>
              )}
            </li>
          ))}
        </ol>
      </nav>
      <JsonLd data={breadcrumbLd(all)} />
    </>
  );
}
