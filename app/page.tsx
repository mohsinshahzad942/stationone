import Image from "next/image";
import Link from "next/link";
import Hero from "@/components/hero/Hero";
import SectionHead from "@/components/SectionHead";
import CarRing from "@/components/CarRing";
import Showroom from "@/components/showroom/Showroom";
import Contracts from "@/components/Contracts";
import Reviews from "@/components/Reviews";
import EnquiryForm from "@/components/EnquiryForm";
import MapEmbed from "@/components/MapEmbed";
import VideoShort from "@/components/VideoShort";
import { Arrow, WhatsApp, Phone } from "@/components/Icons";
import { getPage } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { brands } from "@/lib/catalogue";
import { business, fullAddress, telLink, whatsappLink } from "@/lib/site";

const home = getPage("/")!;

export const metadata = pageMetadata({
  title: home.title, // "Luxury Car Repair Workshop in Dubai | Station One Autos" (unchanged from the live site)
  description:
    "Independent luxury car repair workshop in Al Quoz, Dubai. Servicing, diagnostics, engine, transmission, AC and bodywork for BMW, Mercedes, Porsche and more.",
  path: "/",
  image: "/og/station-one-autos-og.jpg",
});

export default function HomePage() {
  return (
    <>
      {/* 1 — Photo hero */}
      <Hero />

      {/* 2 — Real cars from the workshop on a 3D ring */}
      <CarRing />

      {/* 3 — Services, on a real car */}
      <section aria-labelledby="showroom-title" className="border-t border-line py-24 md:py-32">
        <div className="mx-auto max-w-[1600px] px-5 md:px-10">
          <SectionHead
            id="showroom-title"
            eyebrow="What we do"
            title={<>Pick an area. <span className="serif-accent">See the service.</span></>}
            text="Diagnostics, mechanical and electrical repair, AC, bodywork, PPF and servicing, all in one workshop."
          />
          <div className="mt-14 reveal">
            <Showroom />
          </div>
          <p className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-mist">
            <span>
              {brands.length} makes, from Rolls-Royce, Ferrari and Lamborghini to Toyota and Honda. Independent workshop, not a
              manufacturer dealer.
            </span>
            <Link href="/services/" className="link-line uppercase tracking-[0.18em] text-silver">All services <Arrow /></Link>
            <Link href="/brands/" className="link-line uppercase tracking-[0.18em] text-silver">All brands <Arrow /></Link>
          </p>
        </div>
      </section>

      {/* 4 — Video */}
      <section aria-labelledby="video-title" className="relative overflow-hidden border-t border-line py-24 md:py-32">
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(50%_60%_at_70%_50%,rgb(77_141_255/.10),transparent_70%)]" />
        <div className="relative mx-auto grid max-w-[1600px] items-center gap-14 px-5 md:grid-cols-12 md:px-10">
          <div className="reveal md:col-span-6 md:col-start-2">
            <p className="eyebrow eyebrow-gold">On video</p>
            <h2 id="video-title" className="display display-l mt-5">
              See it <span className="serif-accent">for yourself.</span>
            </h2>
            <p className="lede mt-6 max-w-md">A short from the Station One Autos YouTube channel. Like what you see? Book a visit to our Al Quoz workshop.</p>
            <div className="mt-10 flex flex-wrap gap-3">
              <Link href="/contact/" className="btn btn-primary">Book your appointment <Arrow /></Link>
              <a href={whatsappLink()} target="_blank" rel="noopener" className="btn btn-ghost"><WhatsApp /> WhatsApp us</a>
            </div>
          </div>
          <div className="reveal md:col-span-4">
            <VideoShort id="kcmsiSST05M" title="Station One Autos on YouTube" />
          </div>
        </div>
      </section>

      {/* 5 — Service contracts */}
      <section aria-labelledby="contracts-title" className="border-t border-line bg-coal py-24 md:py-32">
        <div className="mx-auto max-w-[1600px] px-5 md:px-10">
          <SectionHead
            id="contracts-title"
            eyebrow="Service contracts"
            title={<>One price, <span className="serif-accent">60,000 km.</span></>}
            text="Five minor services and one major service, with pickup, detailing and 24/7 roadside assistance included."
          />
          <div className="mt-14 reveal">
            <Contracts headingLevel={3} />
          </div>
        </div>
      </section>

      {/* 6 — Reviews */}
      <section aria-labelledby="reviews-title" className="border-t border-line">
        <div className="mx-auto max-w-[1600px] px-5 py-24 md:px-10 md:py-32">
          <p className="eyebrow eyebrow-gold reveal">Google reviews</p>
          <h2 id="reviews-title" className="sr-only">Customer reviews from Google</h2>
          <div className="mt-10 reveal">
            <Reviews compact />
          </div>
        </div>
      </section>

      {/* 7 — Book and find us */}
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
