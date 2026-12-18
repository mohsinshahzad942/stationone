import AboutHero from "@/components/about/AboutHero";
import Manifesto from "@/components/about/Manifesto";
import TrustPanel from "@/components/about/TrustPanel";
import RichSections from "@/components/RichContent";
import FaqList from "@/components/Faq";
import CtaBand from "@/components/CtaBand";
import PortfolioRail from "@/components/PortfolioRail";
import { getPage } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

const doc = getPage("/about/")!;
export const metadata = pageMetadata({ title: doc.title, description: doc.description, path: "/about/", image: "/media/rollsroyce-brands-stationoneautos2-1.webp" });

export default function AboutPage() {
  const intro = doc.intro.filter((b) => b.t === "p") as { t: "p"; x: string }[];
  return (
    <>
      <AboutHero h1={doc.h1 ?? ""} lede={intro[1]?.x ?? intro[0]?.x ?? ""} />
      <Manifesto />
      <TrustPanel />
      <div className="mx-auto max-w-[1600px] px-5 py-16 md:px-10 md:py-24">
        {intro[0] && intro.length > 1 && <p className="lede mb-16 max-w-3xl">{intro[0].x}</p>}
        <RichSections sections={doc.sections} />
      </div>
      <section aria-labelledby="pf" className="border-t border-line py-20 md:py-28">
        <div className="mx-auto max-w-[1600px] px-5 md:px-10">
          <p className="eyebrow eyebrow-gold">Vehicle portfolio</p>
          <h2 id="pf" className="display display-m mt-4">Recent work at the workshop</h2>
        </div>
        <div className="mt-10"><PortfolioRail /></div>
      </section>
      <FaqList faqs={doc.faqs} />
      <CtaBand />
    </>
  );
}
