import Image from "next/image";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import FaqList from "@/components/Faq";
import CtaBand from "@/components/CtaBand";
import JsonLd from "@/components/JsonLd";
import { Arrow } from "@/components/Icons";
import { getPage } from "@/lib/content";
import { services, serviceGroups } from "@/lib/catalogue";
import { pageMetadata } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site";

const doc = getPage("/services/")!;
export const metadata = pageMetadata({ title: doc.title, description: doc.description, path: "/services/", image: "/media/mclaren-570s-2018-station-one-autos-3.webp" });

export default function ServicesIndex() {
  return (
    <>
      <section className="relative isolate overflow-hidden border-b border-line pt-28 md:pt-36">
        <Image src="/media/mclaren-570s-2018-station-one-autos-3.webp" alt="McLaren 570S in the Station One Autos workshop" fill priority sizes="100vw" className="-z-10 object-cover object-center opacity-45" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/70 to-ink/40" />
        <div className="mx-auto max-w-[1600px] px-5 pb-20 md:px-10 md:pb-28">
          <Breadcrumbs items={[{ name: "Services", href: "/services/" }]} />
          <h1 className="display display-xl mt-12 max-w-[14ch]">{doc.h1}</h1>
          <p className="lede mt-8 max-w-2xl">
            {services.length} services across mechanical, electrical, chassis, body and roadside work, delivered from one workshop in Al Quoz Industrial Area 1, Dubai.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-[1600px] px-5 py-20 md:px-10 md:py-28">
        {serviceGroups.map((g, gi) => {
          const list = services.filter((s) => s.group === g.name);
          return (
            <section key={g.name} aria-labelledby={`g-${gi}`} className="grid gap-8 border-t border-line py-14 md:grid-cols-12">
              <div className="md:col-span-4">
                <p className="eyebrow tabular text-champagne">{String(gi + 1).padStart(2, "0")}</p>
                <h2 id={`g-${gi}`} className="display display-s mt-3">{g.name}</h2>
                <p className="mt-3 text-mist">{g.line}</p>
              </div>
              <ul className="md:col-span-8 divide-y divide-line">
                {list.map((s) => (
                  <li key={s.slug}>
                    <Link href={`/services/${s.slug}/`} className="group grid grid-cols-[4.5rem_1fr_auto] items-center gap-5 py-5">
                      <span className="relative block aspect-square overflow-hidden rounded-sm bg-graphite">
                        <Image src={s.image} alt="" fill sizes="72px" className="object-cover grayscale transition duration-700 group-hover:grayscale-0" />
                      </span>
                      <span>
                        <span className="block text-xl font-medium group-hover:text-champagne">{s.name}</span>
                        <span className="mt-1 block text-sm leading-relaxed text-mist">{s.blurb}</span>
                      </span>
                      <Arrow className="h-4 w-4 text-mist group-hover:text-champagne" />
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>

      <FaqList faqs={doc.faqs} />
      <CtaBand />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Car services at Station One Autos, Dubai",
          itemListElement: services.map((s, i) => ({ "@type": "ListItem", position: i + 1, url: absoluteUrl(`/services/${s.slug}/`), name: s.name })),
        }}
      />
    </>
  );
}
