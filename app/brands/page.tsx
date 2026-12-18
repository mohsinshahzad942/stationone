import Image from "next/image";
import Breadcrumbs from "@/components/Breadcrumbs";
import BrandIndex from "@/components/BrandIndex";
import RichSections from "@/components/RichContent";
import FaqList from "@/components/Faq";
import CtaBand from "@/components/CtaBand";
import { getPage } from "@/lib/content";
import { brands } from "@/lib/catalogue";
import { pageMetadata } from "@/lib/seo";

const doc = getPage("/brands/")!;
export const metadata = pageMetadata({ title: doc.title, description: doc.description, path: "/brands/", image: "/media/rollsroyce-brands-stationoneautos2-1.webp" });

export default function BrandsIndex() {
  const intro = doc.intro.filter((b) => b.t === "p") as { t: "p"; x: string }[];
  return (
    <>
      <section className="relative isolate overflow-hidden border-b border-line pt-28 md:pt-36">
        <Image src="/media/rollsroyce-brands-stationoneautos2-1.webp" alt="Rolls-Royce in the Station One Autos workshop" fill priority sizes="100vw" className="-z-10 object-cover opacity-40" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/75 to-ink/40" />
        <div className="mx-auto max-w-[1600px] px-5 pb-20 md:px-10 md:pb-28">
          <Breadcrumbs items={[{ name: "Brands", href: "/brands/" }]} />
          <h1 className="display display-xl mt-12 max-w-[16ch]">{doc.h1}</h1>
          <p className="lede mt-8 max-w-2xl">{intro[0]?.x}</p>
          <p className="mt-6 text-sm text-mist">{brands.length} makes. Station One Autos is an independent workshop and is not authorised by any manufacturer.</p>
        </div>
      </section>
      <div className="mx-auto max-w-[1600px] px-5 py-20 md:px-10 md:py-28">
        <BrandIndex />
      </div>
      <div className="mx-auto max-w-[1600px] px-5 pb-20 md:px-10">
        <RichSections sections={doc.sections.slice(0, 4)} />
      </div>
      <FaqList faqs={doc.faqs} />
      <CtaBand title="Tell us your make and model." />
    </>
  );
}
