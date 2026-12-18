import { notFound } from "next/navigation";
import Link from "next/link";
import DetailPage from "@/components/DetailPage";
import JsonLd from "@/components/JsonLd";
import { getPage, listPages } from "@/lib/content";
import { brands, brandBySlug, brandServiceLabels, services, brandImage } from "@/lib/catalogue";
import { pageMetadata, serviceLd } from "@/lib/seo";
import { Arrow } from "@/components/Icons";

export const dynamicParams = false;
export function generateStaticParams() {
  return brands.map((b) => ({ brand: b.slug }));
}
type Props = { params: Promise<{ brand: string }> };

export async function generateMetadata({ params }: Props) {
  const { brand } = await params;
  const doc = getPage(`/brands/${brand}/`);
  if (!doc) return {};
  return pageMetadata({ title: doc.title, description: doc.description, path: `/brands/${brand}/`, image: brandImage(brand, doc.images) });
}

const core = ["computer-diagnostics-dubai", "car-service-dubai", "car-engine-repair-dubai", "car-transmission-repair-dubai", "car-electrical-repair-dubai", "car-ac-repair-dubai", "car-suspension-repair-dubai", "car-brake-repair-dubai", "auto-body-shop-dubai", "paint-protection-film-dubai"];

export default async function BrandPage({ params }: Props) {
  const { brand } = await params;
  const doc = getPage(`/brands/${brand}/`);
  const b = brandBySlug[brand];
  if (!doc || !b) notFound();
  const img = brandImage(brand, doc.images);
  const subs = listPages(new RegExp(`^/brands/${brand}/[^/]+/$`));
  const doc2 = { ...doc, sections: doc.sections.map((s) => ({ ...s, blocks: s.blocks.filter((x) => x.t !== "img" || b.match.test(x.src)) })) };

  return (
    <>
      <DetailPage
        doc={doc2}
        crumbs={[{ name: "Brands", href: "/brands/" }, { name: b.name, href: `/brands/${brand}/` }]}
        eyebrow={`${b.name} specialists · Independent workshop`}
        heroImage={img}
        heroAlt={`${b.name} at the Station One Autos workshop in Al Quoz, Dubai`}
        defaultMake={b.name}
        whatsappText={`Hello Station One Autos, I'd like to book my ${b.name}. Model and issue: `}
        relatedTitle={`${b.name} services`}
        related={core.slice(0, 3).map((slug) => services.find((s) => s.slug === slug)!).map((s) => ({ href: `/services/${s.slug}/`, title: `${b.name} ${s.short}`, text: s.blurb, image: s.image }))}
        extra={
          <section className="mx-auto max-w-[1600px] px-5 pb-20 md:px-10">
            <div className="grid gap-10 border-t border-line pt-14 md:grid-cols-12">
              <h2 className="display display-s md:col-span-4">Work we carry out on {b.name} vehicles</h2>
              <ul className="grid gap-x-10 md:col-span-8 sm:grid-cols-2">
                {subs.map((s) => {
                  const key = s.url.split("/")[3];
                  return (
                    <li key={s.url} className="border-b border-line">
                      <Link href={s.url} className="flex items-center justify-between py-4 text-champagne hover:text-bone">
                        {b.name} {brandServiceLabels[key] || key} <Arrow />
                      </Link>
                    </li>
                  );
                })}
                {core.map((slug) => services.find((s) => s.slug === slug)!).map((s) => (
                  <li key={s.slug} className="border-b border-line">
                    <Link href={`/services/${s.slug}/`} className="flex items-center justify-between py-4 text-silver hover:text-bone">
                      {s.name} <Arrow />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        }
      />
      <JsonLd data={serviceLd({ name: `${b.name} service and repair in Dubai`, description: doc.description, path: `/brands/${brand}/`, image: img, serviceType: "Vehicle repair and maintenance", brand: b.name })} />
    </>
  );
}
