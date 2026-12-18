import Image from "next/image";
import Breadcrumbs from "@/components/Breadcrumbs";
import Contracts from "@/components/Contracts";
import RichSections from "@/components/RichContent";
import FaqList from "@/components/Faq";
import CtaBand from "@/components/CtaBand";
import JsonLd from "@/components/JsonLd";
import { getPage } from "@/lib/content";
import { contractPlans } from "@/lib/contracts";
import { pageMetadata, offerCatalogLd } from "@/lib/seo";

const doc = getPage("/service-contracts/")!;
export const metadata = pageMetadata({
  title: "Car Service Contracts Dubai | 4 to 12 Cylinder Plans | Station One Autos",
  description:
    "Car service contracts in Dubai from AED 3,999 + VAT: 60,000 km, no time limit, 5 minor and 1 major service, detailing, pickup and drop-off and 24/7 roadside assistance.",
  path: "/service-contracts/",
  image: "/media/mercedes-s63-e-performance-2024-cropped-3.webp",
});

export default function ServiceContractsPage() {
  const intro = doc.intro.filter((b) => b.t === "p") as { t: "p"; x: string }[];
  return (
    <>
      <section className="relative isolate overflow-hidden border-b border-line pt-28 md:pt-36">
        <Image src="/media/mercedes-s63-e-performance-2024-cropped-3.webp" alt="Mercedes-AMG S 63 E Performance at Station One Autos" fill priority sizes="100vw" className="-z-10 object-cover opacity-40" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/75 to-ink/30" />
        <div className="mx-auto max-w-[1600px] px-5 pb-20 md:px-10 md:pb-28">
          <Breadcrumbs items={[{ name: "Service Contracts", href: "/service-contracts/" }]} />
          <h1 className={`display mt-12 max-w-[22ch] ${(doc.h1 ?? "").length > 50 ? "display-m" : "display-l"}`}>{doc.h1}</h1>
          <div className="lede mt-8 max-w-2xl space-y-4">{intro.map((p, i) => <p key={i}>{p.x}</p>)}</div>
        </div>
      </section>
      <section aria-label="Service contract packages" className="mx-auto max-w-[1600px] px-5 py-20 md:px-10 md:py-28">
        <Contracts />
      </section>
      <div className="mx-auto max-w-[1600px] px-5 pb-20 md:px-10">
        <RichSections sections={doc.sections} />
      </div>
      <FaqList faqs={doc.faqs} />
      <CtaBand title="Find the right plan for your car." whatsappText="Hello Station One Autos, I'd like to ask about a service contract. My car is: " />
      <JsonLd data={offerCatalogLd(contractPlans.map((p) => ({ name: p.name, price: p.price })))} />
    </>
  );
}
