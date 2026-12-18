import Link from "next/link";
import Image from "next/image";
import { business, telLink, whatsappLink, fullAddress } from "@/lib/site";
import { services, brands } from "@/lib/catalogue";
import { ArrowUpRight } from "./Icons";

export default function Footer() {
  const year = new Date().getFullYear();
  const topBrands = brands.filter((b) => b.tier !== "everyday").slice(0, 8);
  const mainServices = services.filter((s) => !s.isNew || s.slug === "computer-diagnostics-dubai").slice(0, 8);
  return (
    <footer className="relative border-t border-line bg-coal pb-24 md:pb-10">
      <div className="mx-auto max-w-[1600px] px-5 md:px-10">
        <div className="grid gap-12 py-16 md:grid-cols-12 md:py-24">
          <div className="md:col-span-4">
            <Link href="/" className="relative block h-12 w-[124px]" aria-label={`${business.name} home`}>
              <Image src="/brand/station-one-autos-logo.webp" alt={`${business.name} logo`} fill sizes="124px" className="object-contain object-left" />
            </Link>
            <p className="mt-6 max-w-sm text-[0.95rem] leading-relaxed text-mist">Independent luxury car workshop in Al Quoz, Dubai.</p>
            <address className="mt-8 not-italic text-sm leading-7 text-silver">
              <a href={business.mapsUrl} target="_blank" rel="noopener" className="hover:text-bone">{fullAddress}</a>
              <br />
              <a href={telLink} className="tabular hover:text-bone">{business.phone}</a>
              <br />
              <a href={`mailto:${business.email}`} className="hover:text-bone">{business.email}</a>
              <br />
              <span className="text-mist">{business.hoursLabel} · {business.closedLabel}</span>
            </address>
            <ul className="mt-8 flex flex-wrap gap-x-5 gap-y-2 text-xs uppercase tracking-[0.18em] text-mist">
              {Object.entries(business.socials).map(([k, v]) => (
                <li key={k}>
                  <a href={v} target="_blank" rel="noopener me" className="inline-flex items-center gap-1 hover:text-bone">
                    {k} <ArrowUpRight className="h-3 w-3" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h2 className="eyebrow">Services</h2>
            <ul className="mt-5 grid gap-2.5 text-sm">
              {mainServices.map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}/`} className="text-silver/85 hover:text-bone">{s.name}</Link>
                </li>
              ))}
              <li>
                <Link href="/services/" className="text-champagne hover:text-bone">All {services.length} services</Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <h2 className="eyebrow">Brands</h2>
            <ul className="mt-5 grid gap-2.5 text-sm">
              {topBrands.map((b) => (
                <li key={b.slug}>
                  <Link href={`/brands/${b.slug}/`} className="text-silver/85 hover:text-bone">{b.name}</Link>
                </li>
              ))}
              <li>
                <Link href="/brands/" className="text-champagne hover:text-bone">All {brands.length} brands</Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h2 className="eyebrow">Workshop</h2>
            <ul className="mt-5 grid gap-2.5 text-sm">
              <li><Link href="/service-contracts/" className="text-silver/85 hover:text-bone">Service Contracts</Link></li>
              <li><Link href="/about/" className="text-silver/85 hover:text-bone">About Station One Autos</Link></li>
              <li><Link href="/areas-we-serve/" className="text-silver/85 hover:text-bone">Areas We Serve</Link></li>
              <li><Link href="/blog/" className="text-silver/85 hover:text-bone">Journal</Link></li>
              <li><Link href="/contact/" className="text-silver/85 hover:text-bone">Contact &amp; Directions</Link></li>
              <li><Link href="/privacy-policy/" className="text-silver/85 hover:text-bone">Privacy Policy</Link></li>
            </ul>
            <div className="mt-10 grid gap-3">
              <Link href="/contact/#book" className="btn btn-primary justify-center">Book Your Appointment</Link>
              <a href={whatsappLink()} target="_blank" rel="noopener" className="btn btn-ghost justify-center">WhatsApp Our Experts</a>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-line py-8 text-xs text-mist md:flex-row md:items-center md:justify-between">
          <p>© {year} {business.name}. Independent workshop, not affiliated with or authorised by any vehicle manufacturer. Brand names are used to describe the vehicles we service.</p>
          <p>
            3D car: <a href="https://github.com/KhronosGroup/glTF-Sample-Assets/tree/main/Models/CarConcept" target="_blank" rel="noopener" className="underline underline-offset-2 hover:text-bone">&ldquo;Car Concept&rdquo;</a> by Eric Chadwick / Darmstadt Graphics Group,{" "}
            <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener license" className="underline underline-offset-2 hover:text-bone">CC BY 4.0</a>, modified. A concept model, not a customer vehicle.
          </p>
        </div>
      </div>
    </footer>
  );
}
