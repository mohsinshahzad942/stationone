import { notFound } from "next/navigation";
import DetailPage from "@/components/DetailPage";
import JsonLd from "@/components/JsonLd";
import { getPage, listPages } from "@/lib/content";
import { brandBySlug, brandServiceLabels, brandServiceToService, serviceBySlug, portfolio } from "@/lib/catalogue";
import { pageMetadata, serviceLd } from "@/lib/seo";

export const dynamicParams = false;
export function generateStaticParams() {
  return listPages(/^\/brands\/[^/]+\/[^/]+\/$/).map((p) => {
    const [, , brand, service] = p.url.split("/");
    return { brand, service };
  });
}
type Props = { params: Promise<{ brand: string; service: string }> };

export async function generateMetadata({ params }: Props) {
  const { brand, service } = await params;
  const doc = getPage(`/brands/${brand}/${service}/`);
  if (!doc) return {};
  const b = brandBySlug[brand];
  const img = doc.images.find((i) => b?.match.test(i.src))?.src || portfolio.find((p) => p.brand === brand)?.src;
  return pageMetadata({ title: doc.title, description: doc.description, path: `/brands/${brand}/${service}/`, image: img });
}

export default async function BrandServicePage({ params }: Props) {
  const { brand, service } = await params;
  const doc = getPage(`/brands/${brand}/${service}/`);
  const b = brandBySlug[brand];
  if (!doc || !b) notFound();
  const label = brandServiceLabels[service] || service;
  const general = serviceBySlug[brandServiceToService[service]];
  const img = doc.images.find((i) => b.match.test(i.src))?.src || portfolio.find((p) => p.brand === brand)?.src || general?.image;
  const doc2 = { ...doc, sections: doc.sections.map((s) => ({ ...s, blocks: s.blocks.filter((x) => x.t !== "img" || b.match.test(x.src)) })) };
  const siblings = listPages(new RegExp(`^/brands/${brand}/[^/]+/$`)).filter((p) => p.url !== doc.url);

  const related = [
    ...(general ? [{ href: `/services/${general.slug}/`, title: general.name, text: general.blurb, image: general.image }] : []),
    { href: `/brands/${brand}/`, title: `${b.name} service & repair`, text: `Everything we do for ${b.name} owners in Dubai.`, image: portfolio.find((p) => p.brand === brand)?.src || general?.image },
    ...siblings.slice(0, 1).map((p) => {
      const k = p.url.split("/")[3];
      const g = serviceBySlug[brandServiceToService[k]];
      return { href: p.url, title: `${b.name} ${brandServiceLabels[k] || k}`, text: g?.blurb, image: g?.image };
    }),
  ];

  return (
    <>
      <DetailPage
        doc={doc2}
        crumbs={[{ name: "Brands", href: "/brands/" }, { name: b.name, href: `/brands/${brand}/` }, { name: label, href: `/brands/${brand}/${service}/` }]}
        eyebrow={`${b.name} · ${label}`}
        heroImage={img}
        heroAlt={`${b.name} at Station One Autos, Al Quoz, Dubai`}
        serviceName={general?.name}
        defaultMake={b.name}
        whatsappText={`Hello Station One Autos, I'd like to ask about ${b.name} ${label}. Model: `}
        related={related}
        relatedTitle="Keep reading"
      />
      <JsonLd data={serviceLd({ name: `${b.name} ${label} in Dubai`, description: doc.description, path: `/brands/${brand}/${service}/`, image: img, serviceType: general?.name || label, brand: b.name })} />
    </>
  );
}
