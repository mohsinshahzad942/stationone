import type { Metadata } from "next";
import { business, SITE_URL, absoluteUrl, fullAddress } from "./site";

const DEFAULT_OG = "/og/station-one-autos-og.jpg";

export function pageMetadata(opts: {
  title: string;
  description: string;
  path: string;
  image?: string | null;
  type?: "website" | "article";
  publishedTime?: string | null;
  modifiedTime?: string | null;
  noindex?: boolean;
}): Metadata {
  const url = absoluteUrl(opts.path);
  const image = absoluteUrl(opts.image || DEFAULT_OG);
  return {
    title: { absolute: opts.title },
    description: opts.description,
    alternates: { canonical: url },
    robots: opts.noindex ? { index: false, follow: true } : { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
    openGraph: {
      type: opts.type || "website",
      url,
      title: opts.title,
      description: opts.description,
      siteName: business.name,
      locale: "en_AE",
      images: [{ url: image }],
      ...(opts.type === "article"
        ? { publishedTime: opts.publishedTime || undefined, modifiedTime: opts.modifiedTime || undefined }
        : {}),
    },
    twitter: { card: "summary_large_image", title: opts.title, description: opts.description, images: [image] },
  };
}

/* ---------------------------------------------------------------- JSON-LD */
export const ORG_ID = `${SITE_URL}/#organization`;
export const BUSINESS_ID = `${SITE_URL}/#autorepair`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

export function businessLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": ORG_ID,
        name: business.name,
        url: SITE_URL,
        logo: absoluteUrl("/brand/station-one-autos-logo.png"),
        email: business.email,
        telephone: business.phoneE164,
        sameAs: Object.values(business.socials),
      },
      {
        "@type": ["AutoRepair", "AutomotiveBusiness"],
        "@id": BUSINESS_ID,
        name: business.name,
        description: business.description,
        url: SITE_URL,
        image: [absoluteUrl("/media/mclaren-570s-2018-station-one-autos-3.webp"), absoluteUrl("/media/lamborghini-urus-2023-1.webp")],
        logo: absoluteUrl("/brand/station-one-autos-logo.png"),
        telephone: business.phoneE164,
        email: business.email,
        priceRange: "AED",
        address: {
          "@type": "PostalAddress",
          streetAddress: business.address.street,
          addressLocality: business.address.locality,
          addressRegion: business.address.region,
          addressCountry: business.address.country,
        },
        geo: { "@type": "GeoCoordinates", latitude: business.geo.lat, longitude: business.geo.lng },
        hasMap: business.mapsUrl,
        openingHoursSpecification: business.hours.map((h) => ({
          "@type": "OpeningHoursSpecification",
          dayOfWeek: h.days.map((d) => `https://schema.org/${d}`),
          opens: h.opens,
          closes: h.closes,
        })),
        areaServed: { "@type": "City", name: "Dubai", sameAs: "https://en.wikipedia.org/wiki/Dubai" },
        parentOrganization: { "@id": ORG_ID },
        sameAs: Object.values(business.socials),
        contactPoint: [
          { "@type": "ContactPoint", telephone: business.phoneE164, contactType: "customer service", areaServed: "AE", availableLanguage: ["English", "Arabic"] },
        ],
      },
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        url: SITE_URL,
        name: business.name,
        publisher: { "@id": ORG_ID },
        inLanguage: "en-AE",
        potentialAction: {
          "@type": "SearchAction",
          target: { "@type": "EntryPoint", urlTemplate: `${SITE_URL}/blog/?q={search_term_string}` },
          "query-input": "required name=search_term_string",
        },
      },
    ],
  };
}

export function breadcrumbLd(items: { name: string; href: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: absoluteUrl(c.href) })),
  };
}

export function serviceLd(opts: { name: string; description: string; path: string; image?: string; serviceType?: string; brand?: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${absoluteUrl(opts.path)}#service`,
    name: opts.name,
    serviceType: opts.serviceType || opts.name,
    description: opts.description,
    url: absoluteUrl(opts.path),
    ...(opts.image ? { image: absoluteUrl(opts.image) } : {}),
    provider: { "@id": BUSINESS_ID },
    areaServed: { "@type": "City", name: "Dubai" },
    ...(opts.brand ? { brand: { "@type": "Brand", name: opts.brand } } : {}),
    availableChannel: {
      "@type": "ServiceChannel",
      servicePhone: { "@type": "ContactPoint", telephone: business.phoneE164 },
      serviceLocation: { "@type": "Place", name: business.name, address: fullAddress },
    },
  };
}

export function articleLd(opts: {
  title: string;
  description: string;
  path: string;
  image?: string | null;
  published?: string | null;
  modified?: string | null;
  author?: { name: string; slug: string } | null;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${absoluteUrl(opts.path)}#article`,
    headline: opts.title.slice(0, 110),
    description: opts.description,
    mainEntityOfPage: absoluteUrl(opts.path),
    url: absoluteUrl(opts.path),
    ...(opts.image ? { image: [absoluteUrl(opts.image)] } : {}),
    datePublished: opts.published || undefined,
    dateModified: opts.modified || opts.published || undefined,
    author: opts.author
      ? { "@type": "Person", name: opts.author.name, url: absoluteUrl(`/author/${opts.author.slug}/`) }
      : { "@type": "Organization", "@id": ORG_ID, name: business.name },
    publisher: { "@id": ORG_ID },
    inLanguage: "en-AE",
  };
}

export function offerCatalogLd(plans: { name: string; price: number }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${SITE_URL}/service-contracts/#service`,
    name: "Vehicle Service Contracts",
    serviceType: "Vehicle maintenance contract",
    provider: { "@id": BUSINESS_ID },
    areaServed: { "@type": "City", name: "Dubai" },
    url: `${SITE_URL}/service-contracts/`,
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Service contracts by engine size",
      itemListElement: plans.map((p) => ({
        "@type": "Offer",
        name: p.name,
        url: `${SITE_URL}/service-contracts/`,
        priceSpecification: {
          "@type": "UnitPriceSpecification",
          price: p.price,
          priceCurrency: "AED",
          valueAddedTaxIncluded: false,
        },
        seller: { "@id": BUSINESS_ID },
      })),
    },
  };
}
