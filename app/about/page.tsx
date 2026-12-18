import Image from "next/image";
import Breadcrumbs from "@/components/Breadcrumbs";
import RichSections from "@/components/RichContent";
import FaqList from "@/components/Faq";
import CtaBand from "@/components/CtaBand";
import PortfolioRail from "@/components/PortfolioRail";
import Reviews from "@/components/Reviews";
import { getPage } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

const doc = getPage("/about/")!;
export const metadata = pageMetadata({ title: doc.title, description: doc.description, path: "/about/", image: "/media/rollsroyce-brands-stationoneautos2-1.webp" });

export default function AboutPage() {
  const intro = doc.intro.filter((b) => b.t === "p") as { t: "p"; x: string }[];
  return (
    <>
      <section className="border-b border-line pt-28 md:pt-36">
        <div className="mx-auto max-w-[1600px] px-5 md:px-10">
          <Breadcrumbs items={[{ name: "About", href: "/about/" }]} />
          <div className="mt-12 grid gap-12 pb-16 md:grid-cols-12">
            <h1 className="display display-l md:col-span-7">{doc.h1}</h1>
            <div className="body-copy space-y-5 md:col-span-4 md:col-start-9 md:pt-3">{intro.map((p, i) => <p key={i}>{p.x}</p>)}</div>
          </div>
        </div>
        <div className="grid grid-cols-12 gap-3 px-3 pb-3 md:gap-4 md:px-4 md:pb-4">
          <div className="relative col-span-12 aspect-[16/9] overflow-hidden md:col-span-8 md:aspect-auto md:h-[70vh]">
            <Image src="/media/rollsroyce-brands-stationoneautos2-1.webp" alt="Rolls-Royce in the Station One Autos workshop, Al Quoz" fill priority sizes="(min-width:768px) 66vw, 100vw" className="object-cover" />
          </div>
          <div className="relative col-span-6 aspect-[3/4] overflow-hidden md:col-span-4 md:aspect-auto md:h-[70vh]">
            <Image src="/media/rolls-royce-station-one-autos.webp" alt="Rolls-Royce under inspection at Station One Autos" fill sizes="(min-width:768px) 33vw, 50vw" className="object-cover" />
          </div>
          <div className="relative col-span-6 aspect-[3/4] overflow-hidden md:hidden">
            <Image src="/media/bentley-station-one-autos-3.webp" alt="Bentley at Station One Autos" fill sizes="50vw" className="object-cover" />
          </div>
        </div>
      </section>
      <div className="mx-auto max-w-[1600px] px-5 py-16 md:px-10 md:py-24">
        <RichSections sections={doc.sections} />
      </div>
      <section aria-labelledby="pf" className="border-t border-line py-20 md:py-28">
        <div className="mx-auto max-w-[1600px] px-5 md:px-10">
          <p className="eyebrow eyebrow-gold">Vehicle portfolio</p>
          <h2 id="pf" className="display display-m mt-4">Recent work at the workshop</h2>
        </div>
        <div className="mt-10"><PortfolioRail /></div>
      </section>
      <section aria-labelledby="rv" className="border-t border-line bg-coal">
        <div className="mx-auto max-w-[1600px] px-5 py-20 md:px-10 md:py-28">
          <h2 id="rv" className="eyebrow eyebrow-gold">What customers say</h2>
          <div className="mt-10"><Reviews /></div>
        </div>
      </section>
      <FaqList faqs={doc.faqs} />
      <CtaBand />
    </>
  );
}
