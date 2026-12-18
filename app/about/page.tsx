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
        <div className="relative px-3 pb-3 md:px-4 md:pb-4">
          <div className="hud-corners relative h-[62svh] overflow-hidden rounded-sm md:h-[82vh]">
            <Image src="/media/rollsroyce-brands-stationoneautos2-1.webp" alt="Rolls-Royce in the Station One Autos workshop, Al Quoz" fill priority sizes="100vw" className="hero-drift object-cover" />
            <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink via-ink/45 to-ink/30" />
            <div aria-hidden className="hud-grid absolute inset-0 opacity-30" />
            <div className="absolute inset-x-0 bottom-0 flex flex-col gap-6 p-5 md:flex-row md:items-end md:justify-between md:p-10">
              <div>
                <p className="eyebrow eyebrow-gold">Inside the workshop</p>
                <p className="display display-m mt-3 max-w-xl">18th Street, Al Quoz Industrial Area&nbsp;1</p>
              </div>
              <figure className="hud-corners relative hidden w-[min(30vw,420px)] overflow-hidden rounded-sm border border-line bg-ink/60 backdrop-blur md:block">
                <div className="relative aspect-[4/3]">
                  <Image src="/media/rolls-royce-station-one-autos.webp" alt="Rolls-Royce under inspection at Station One Autos" fill sizes="30vw" className="object-cover" />
                </div>
                <figcaption className="mono flex items-center gap-2 px-4 py-3 text-[0.62rem] uppercase tracking-[0.18em] text-silver">
                  <span aria-hidden className="h-1.5 w-1.5 animate-pulse rounded-full bg-champagne" /> Real customer car · on inspection
                </figcaption>
              </figure>
            </div>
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
