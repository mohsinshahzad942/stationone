import { notFound } from "next/navigation";
import DetailPage from "@/components/DetailPage";
import JsonLd from "@/components/JsonLd";
import { getPage, listPages } from "@/lib/content";
import { services, serviceBySlug, brandServiceToService, brandBySlug, brandServiceLabels } from "@/lib/catalogue";
import { pageMetadata, serviceLd } from "@/lib/seo";
import Link from "next/link";

export const dynamicParams = false;
export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const doc = getPage(`/services/${slug}/`);
  const s = serviceBySlug[slug];
  if (!doc || !s) return {};
  return pageMetadata({ title: doc.title, description: doc.description, path: `/services/${slug}/`, image: s.image });
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const doc = getPage(`/services/${slug}/`);
  const s = serviceBySlug[slug];
  if (!doc || !s) notFound();

  // Brand-specific versions of this service that exist on the site (internal links).
  const brandVersions = listPages(/^\/brands\/[^/]+\/[^/]+\/$/)
    .map((p) => {
      const [, , brand, sub] = p.url.split("/");
      return { url: p.url, brand: brandBySlug[brand]?.name, sub, label: brandServiceLabels[sub] };
    })
    .filter((b) => b.brand && brandServiceToService[b.sub] === slug);

  return (
    <>
      <DetailPage
        doc={doc}
        crumbs={[{ name: "Services", href: "/services/" }, { name: s.name, href: `/services/${slug}/` }]}
        eyebrow={s.group}
        heroImage={s.image}
        heroAlt={`${s.name} at Station One Autos, Al Quoz, Dubai`}
        serviceName={s.name}
        whatsappText={`Hello Station One Autos, I'd like to ask about ${s.name}. My car is: `}
        related={s.related.map((r) => serviceBySlug[r]).filter(Boolean).map((r) => ({ href: `/services/${r.slug}/`, title: r.name, text: r.blurb, image: r.image }))}
        extra={
          brandVersions.length > 0 ? (
            <section className="mx-auto max-w-[1600px] px-5 pb-20 md:px-10">
              <h2 className="eyebrow eyebrow-gold">{s.name} by brand</h2>
              <ul className="mt-5 flex flex-wrap gap-2">
                {brandVersions.map((b) => (
                  <li key={b.url}>
                    <Link href={b.url} className="inline-flex rounded-full border border-line px-4 py-2 text-sm text-silver hover:border-champagne hover:text-bone">
                      {b.brand} {b.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ) : null
        }
      />
      <JsonLd data={serviceLd({ name: s.name, description: doc.description, path: `/services/${slug}/`, image: s.image })} />
    </>
  );
}
