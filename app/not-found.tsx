import Link from "next/link";
import { services } from "@/lib/catalogue";
import { business, telLink, whatsappLink } from "@/lib/site";

export const metadata = { title: "Page not found | Station One Autos", robots: { index: false } };

export default function NotFound() {
  return (
    <section className="mx-auto grid min-h-[80svh] max-w-[1600px] gap-12 px-5 pb-24 pt-36 md:grid-cols-12 md:px-10">
      <div className="md:col-span-7">
        <p className="eyebrow eyebrow-gold">404 · Wrong turn</p>
        <h1 className="display display-xl mt-5">This page isn&apos;t in the workshop.</h1>
        <p className="lede mt-8 max-w-xl">
          The link may be old or mistyped. Try one of the pages below, or tell us what you were looking for.
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <Link href="/" className="btn btn-primary">Back to home</Link>
          <a href={whatsappLink()} target="_blank" rel="noopener" className="btn btn-ghost">WhatsApp us</a>
          <a href={telLink} className="btn btn-ghost">Call {business.phone}</a>
        </div>
      </div>
      <nav aria-label="Popular pages" className="md:col-span-4 md:col-start-9 md:self-end">
        <ul className="divide-y divide-line border-y border-line">
          {[{ href: "/services/", name: "All services" }, { href: "/brands/", name: "Brands we service" }, { href: "/service-contracts/", name: "Service contracts" }, { href: "/blog/", name: "Blog" }, ...services.slice(0, 4).map((s) => ({ href: `/services/${s.slug}/`, name: s.name }))].map((l) => (
            <li key={l.href}><Link href={l.href} className="flex justify-between py-4 text-silver hover:text-bone">{l.name}<span aria-hidden>→</span></Link></li>
          ))}
        </ul>
      </nav>
    </section>
  );
}
