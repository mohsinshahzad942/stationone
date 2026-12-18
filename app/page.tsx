import Image from "next/image";
import Link from "next/link";
import Hero from "@/components/hero/Hero";
import SectionHead from "@/components/SectionHead";
import ServicesShowcase from "@/components/ServicesShowcase";
import PortfolioRail from "@/components/PortfolioRail";
import CinematicImage from "@/components/CinematicImage";
import SymptomFinder from "@/components/SymptomFinder";
import Contracts from "@/components/Contracts";
import BrandIndex from "@/components/BrandIndex";
import Reviews from "@/components/Reviews";
import FaqList from "@/components/Faq";
import EnquiryForm from "@/components/EnquiryForm";
import MapEmbed from "@/components/MapEmbed";
import { Arrow, WhatsApp, Phone } from "@/components/Icons";
import { getPage, getPosts } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { areas, brands, services } from "@/lib/catalogue";
import { business, fullAddress, telLink, whatsappLink } from "@/lib/site";

const home = getPage("/")!;

export const metadata = pageMetadata({
  title: home.title, // "Luxury Car Repair Workshop in Dubai | Station One Autos" (unchanged from the live site)
  description:
    "Independent luxury car repair workshop in Al Quoz, Dubai. Diagnostics, servicing, engine, transmission, electrical, AC, bodywork, PPF and wrapping for BMW, Mercedes, Porsche, Range Rover, Rolls-Royce and 45+ makes.",
  path: "/",
  image: "/og/station-one-autos-og.jpg",
});

const why = [
  { t: "Luxury and everyday cars", d: "We repair and service European, American and Japanese vehicles, including a wide range of luxury and premium brands.", href: "/brands/" },
  { t: "Diagnosis before repair", d: "We inspect reported faults to identify the cause before recommending suitable repairs.", href: "/services/computer-diagnostics-dubai/" },
  { t: "Clear repair estimates", d: "Discuss the required parts, labour and estimated costs with our team before approving the work.", href: "/contact/#book" },
  { t: "Convenient Al Quoz location", d: "Visit our workshop on 18th Street, Al Quoz Industrial Area 1, Dubai, or ask about collection and delivery.", href: "/contact/" },
];

const steps = [
  { t: "Tell us about the car", d: "Start with your vehicle's make, model and the problem you are experiencing. Our team helps you choose the right inspection or service." },
  { t: "Inspection & estimate", d: "Once the car has been inspected, we discuss the recommended work, estimated costs and expected completion time before you approve anything." },
  { t: "Repair & handover", d: "From scheduled maintenance to complex repairs, we explain what was done and what to expect when you collect your vehicle." },
];

export default function HomePage() {
  const posts = getPosts().slice(0, 3);
  return (
    <>
      {/* 1 — Cinematic 3D hero */}
      <Hero />

      {/* 2 — Introduction */}
      <section aria-labelledby="intro-title" className="relative mx-auto max-w-[1600px] px-5 pt-10 pb-28 md:px-10 md:pb-40">
        <div className="grid gap-12 md:grid-cols-12">
          <p className="eyebrow reveal md:col-span-3">Complete auto service &amp; repair</p>
          <div className="md:col-span-9">
            <h2 id="intro-title" className="display display-m reveal max-w-[22ch]">
              From everyday cars to <span className="serif-accent text-champagne">luxury and high-performance</span> vehicles, under one roof in Al Quoz.
            </h2>
            <div className="mt-12 grid gap-10 md:grid-cols-2">
              <p className="body-copy reveal reveal-delay-1">
                Station One Autos brings car servicing, mechanical and electrical repairs, diagnostics, bodywork, detailing and paint protection together in one
                workshop. Whether your car needs routine maintenance, a complex repair or a new look, you speak directly with the team that works on it.
              </p>
              <dl className="reveal reveal-delay-2 grid grid-cols-2 gap-px overflow-hidden border border-line bg-line text-sm">
                {[
                  [String(services.length), "services, from diagnostics to PPF"],
                  [String(brands.length), "makes serviced, supercar to SUV"],
                  ["6", "days a week, Monday to Saturday"],
                  ["8–10", "opening hours, 8 AM to 10 PM"],
                ].map(([n, l]) => (
                  <div key={l} className="bg-ink p-5">
                    <dt className="sr-only">{l}</dt>
                    <dd>
                      <span className="display block text-4xl tabular metal-text">{n}</span>
                      <span className="mt-2 block text-mist">{l}</span>
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* 3 — Service categories */}
      <section aria-labelledby="services-title" className="border-t border-line bg-coal">
        <div className="mx-auto max-w-[1600px] px-5 py-24 md:px-10 md:py-36">
          <SectionHead
            id="services-title"
            eyebrow="Car repairs & auto services in Dubai"
            title={<>Seven disciplines. <span className="serif-accent">One workshop.</span></>}
            text={<>Every job starts with the same thing: finding the cause. Choose a discipline to see the services inside it.</>}
          />
          <div className="mt-16 reveal">
            <ServicesShowcase />
          </div>
          <div className="mt-12 flex justify-end">
            <Link href="/services/" className="link-line text-sm uppercase tracking-[0.18em]">All {services.length} services <Arrow /></Link>
          </div>
        </div>
      </section>

      {/* 4 — Portfolio */}
      <section aria-labelledby="portfolio-title" className="py-24 md:py-36">
        <div className="mx-auto max-w-[1600px] px-5 md:px-10">
          <SectionHead
            id="portfolio-title"
            eyebrow="Vehicles at our Al Quoz workshop"
            title={<>Photographed <span className="serif-accent">in our bays.</span></>}
            text="Real cars, real work. Our portfolio includes a 2023 Lamborghini Urus, a 2018 McLaren 570S, a 2015 Ferrari 488 GTB and Rolls-Royce Ghost and Cullinan bodywork."
          />
        </div>
        <div className="mt-12 reveal">
          <PortfolioRail />
        </div>
      </section>

      {/* 5 — Why choose */}
      <section aria-labelledby="why-title" className="border-t border-line">
        <div className="mx-auto max-w-[1600px] px-5 py-24 md:px-10 md:py-36">
          <div className="grid gap-16 md:grid-cols-12">
            <div className="md:col-span-5">
              <div className="md:sticky md:top-28">
                <p className="eyebrow eyebrow-gold reveal">Why Dubai trusts Station One Autos</p>
                <h2 id="why-title" className="display display-l mt-5 reveal">Know what&apos;s wrong <span className="serif-accent">before you pay</span> to fix it.</h2>
                <p className="body-copy mt-8 max-w-md reveal">We help you understand your car&apos;s condition, the repairs it needs and the estimated costs before you decide to proceed.</p>
              </div>
            </div>
            <ol className="md:col-span-6 md:col-start-7">
              {why.map((w, i) => (
                <li key={w.t} className="reveal border-t border-line py-10 first:border-t-0 first:pt-0 md:first:pt-2">
                  <Link href={w.href} className="group grid grid-cols-[3rem_1fr] gap-4">
                    <span className="display text-3xl tabular text-champagne/70">{i + 1}</span>
                    <span>
                      <span className="display display-s block transition-colors group-hover:text-champagne">{w.t}</span>
                      <span className="body-copy mt-3 block">{w.d}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* 6 — Expertise (cinematic transition) */}
      <section aria-labelledby="expertise-title" className="relative">
        <CinematicImage src="/media/ferrari-488gtb-2015-station-one-autos-1.webp" alt="2015 Ferrari 488 GTB in the Station One Autos workshop, Al Quoz, Dubai" caption="Ferrari 488 GTB · 2015 · Station One Autos, Al Quoz" />
        <div className="mx-auto max-w-[1600px] px-5 py-24 md:px-10 md:py-32">
          <div className="grid gap-12 md:grid-cols-12">
            <h2 id="expertise-title" className="display display-l reveal md:col-span-6">
              Our automotive <span className="serif-accent">expertise</span>
            </h2>
            <div className="md:col-span-5 md:col-start-8 grid gap-8">
              <p className="body-copy reveal">
                A Porsche and a Toyota may need very different parts and diagnostic tests, even when they show similar symptoms. Our work covers the systems that
                matter most in Dubai: cooling and air conditioning under sustained heat, batteries and charging, transmissions in stop-start traffic, and the air
                suspension and electronics found on modern luxury cars.
              </p>
              <ul className="reveal grid gap-0 border-t border-line text-silver">
                {[
                  ["Diagnostics", "Fault codes, live data and mechanical inspection", "/services/computer-diagnostics-dubai/"],
                  ["Programming", "ECU coding, module set-up and key programming", "/services/car-ecu-programming-dubai/"],
                  ["Drivetrain", "Engine, gearbox and transmission repair", "/services/car-transmission-repair-dubai/"],
                  ["Chassis", "Air suspension, brakes, alignment and tyres", "/services/car-suspension-repair-dubai/"],
                  ["Surface", "Bodywork, PPF, wrapping, carbon fibre, detailing", "/services/paint-protection-film-dubai/"],
                ].map(([k, v, href]) => (
                  <li key={k} className="border-b border-line">
                    <Link href={href} className="grid grid-cols-[8rem_1fr] gap-4 py-4 hover:text-bone">
                      <span className="eyebrow pt-1">{k}</span>
                      <span>{v}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 7 — Interactive symptom finder */}
      <section aria-labelledby="symptoms-title" className="border-t border-line bg-coal">
        <div className="mx-auto max-w-[1600px] px-5 py-24 md:px-10 md:py-36">
          <SectionHead id="symptoms-title" eyebrow="What is wrong with your car?" title={<>Start with the <span className="serif-accent">symptom.</span></>} text="Use these common symptoms to decide what to discuss with our workshop." />
          <div className="mt-16 reveal">
            <SymptomFinder />
          </div>
        </div>
      </section>

      {/* 8 — Maintenance contracts */}
      <section aria-labelledby="contracts-title" className="py-24 md:py-36">
        <div className="mx-auto max-w-[1600px] px-5 md:px-10">
          <SectionHead
            id="contracts-title"
            eyebrow="Car maintenance & service contracts"
            title={<>Plan your servicing <span className="serif-accent">by engine size.</span></>}
            text="One price covers 60,000 km with no time limit: five minor services, one major service, detailing, pickup and drop-off and 24/7 roadside assistance."
          />
          <div className="mt-16 reveal">
            <Contracts headingLevel={3} />
          </div>
          <div className="mt-12">
            <Link href="/service-contracts/" className="link-line text-sm uppercase tracking-[0.18em]">Service contract details <Arrow /></Link>
          </div>
        </div>
      </section>

      {/* 9 — Brands */}
      <section aria-labelledby="brands-title" className="border-t border-line">
        <div className="mx-auto max-w-[1600px] px-5 py-24 md:px-10 md:py-36">
          <SectionHead id="brands-title" eyebrow="Car brands we work with" title={<>{brands.length} makes. <span className="serif-accent">One standard.</span></>} text="We work with luxury, premium and everyday cars. Station One Autos is an independent workshop and is not a manufacturer-authorised dealer." />
          <div className="mt-16 reveal">
            <BrandIndex />
          </div>
        </div>
      </section>

      {/* 10 — Testimonials */}
      <section aria-labelledby="reviews-title" className="border-t border-line bg-coal">
        <div className="mx-auto max-w-[1600px] px-5 py-24 md:px-10 md:py-36">
          <p className="eyebrow eyebrow-gold reveal">Customer reviews</p>
          <h2 id="reviews-title" className="sr-only">Customer reviews from Google</h2>
          <div className="mt-10 reveal">
            <Reviews />
          </div>
        </div>
      </section>

      {/* 11 — How it works */}
      <section aria-labelledby="process-title" className="py-24 md:py-36">
        <div className="mx-auto max-w-[1600px] px-5 md:px-10">
          <SectionHead id="process-title" eyebrow="What to expect when you visit" title={<>Three steps, <span className="serif-accent">no surprises.</span></>} />
          <ol className="mt-16 grid gap-px overflow-hidden border border-line bg-line md:grid-cols-3">
            {steps.map((s, i) => (
              <li key={s.t} className="reveal relative bg-ink p-8 md:p-12">
                <span className="display block text-[5rem] leading-none tabular text-steel">{i + 1}</span>
                <h3 className="display display-s mt-8">{s.t}</h3>
                <p className="body-copy mt-4">{s.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 12 — Areas we serve */}
      <section aria-labelledby="areas-title" className="relative isolate overflow-hidden border-t border-line">
        <Image src="/media/rollsroyce-brands-stationoneautos9.webp" alt="" fill sizes="100vw" className="-z-10 object-cover opacity-20" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-b from-ink via-ink/80 to-ink" />
        <div className="mx-auto max-w-[1600px] px-5 py-24 md:px-10 md:py-36">
          <SectionHead
            id="areas-title"
            eyebrow="Your local auto workshop"
            title={<>Serving drivers <span className="serif-accent">across Dubai.</span></>}
            text={<>Based in Al Quoz Industrial Area 1, we welcome motorists from across the city. <Link href="/areas-we-serve/" className="underline decoration-champagne/60 underline-offset-4">How to reach us and collection options</Link>.</>}
          />
          <div className="mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {areas.map((a) => (
              <div key={a.group} className="reveal">
                <h3 className="eyebrow eyebrow-gold">{a.group}</h3>
                <ul className="mt-4 grid gap-2 text-silver">
                  {a.items.map((x) => <li key={x}>{x}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 13 — Latest articles */}
      <section aria-labelledby="journal-title" className="border-t border-line">
        <div className="mx-auto max-w-[1600px] px-5 py-24 md:px-10 md:py-36">
          <SectionHead id="journal-title" eyebrow="Journal" title={<>Written by <span className="serif-accent">the workshop.</span></>} text="Cost guides, fault explainers and maintenance advice for Dubai drivers." />
          <ul className="mt-16 grid gap-10 md:grid-cols-3">
            {posts.map((p, i) => (
              <li key={p.slug} className={`reveal reveal-delay-${i + 1}`}>
                <Link href={`/blog/${p.slug}/`} className="group block">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-sm bg-graphite">
                    {p.cover && <Image src={p.cover.src} alt={p.cover.alt || p.h1 || p.title} fill sizes="(min-width:768px) 33vw, 100vw" className="object-cover transition-transform duration-[1200ms] group-hover:scale-[1.04]" />}
                  </div>
                  <p className="mt-5 text-xs uppercase tracking-[0.18em] text-mist">{p.published ? new Date(p.published).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" }) : ""}</p>
                  <h3 className="mt-2 text-xl font-medium leading-snug group-hover:text-champagne">{p.h1 || p.title}</h3>
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-12">
            <Link href="/blog/" className="link-line text-sm uppercase tracking-[0.18em]">All articles <Arrow /></Link>
          </div>
        </div>
      </section>

      {/* 14 — FAQ */}
      <div className="border-t border-line bg-coal">
        <FaqList faqs={home.faqs} title="Questions customers ask most" />
      </div>

      {/* 15 + 16 — Appointment & contact */}
      <section id="book" aria-labelledby="book-title" className="border-t border-line">
        <div className="mx-auto grid max-w-[1600px] gap-16 px-5 py-24 md:px-10 md:py-36 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="eyebrow eyebrow-gold">Book your appointment</p>
            <h2 id="book-title" className="display display-l mt-5">Bring it to <span className="serif-accent">Al Quoz.</span></h2>
            <p className="lede mt-6 max-w-md">Tell us about your car and the work it needs. We&apos;ll confirm the appointment by your preferred method.</p>
            <div className="mt-10 grid gap-6 text-silver">
              <a href={telLink} className="flex items-center gap-4 hover:text-bone"><Phone className="h-5 w-5 text-champagne" /><span className="tabular">{business.phone}</span></a>
              <a href={whatsappLink()} target="_blank" rel="noopener" className="flex items-center gap-4 hover:text-bone"><WhatsApp className="h-5 w-5 text-champagne" />WhatsApp our experts</a>
              <p className="leading-relaxed">{fullAddress}<br /><span className="text-mist">{business.hoursLabel} · {business.closedLabel}</span></p>
            </div>
            <MapEmbed className="mt-10 aspect-[4/3]" />
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <EnquiryForm />
          </div>
        </div>
      </section>
    </>
  );
}
