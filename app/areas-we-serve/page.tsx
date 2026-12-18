import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import CtaBand from "@/components/CtaBand";
import JsonLd from "@/components/JsonLd";
import MapEmbed from "@/components/MapEmbed";
import { areas, services } from "@/lib/catalogue";
import { breadcrumbLd, pageMetadata } from "@/lib/seo";
import { business, fullAddress, telLink, whatsappLink } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Areas We Serve Across Dubai | Station One Autos, Al Quoz",
  description:
    "Station One Autos is a luxury car repair workshop in Al Quoz Industrial Area 1. See the Dubai communities we regularly serve, how to reach us and how to ask about vehicle collection.",
  path: "/areas-we-serve/",
});

const crumbs = [{ name: "Areas We Serve", href: "/areas-we-serve/" }];

export default function AreasPage() {
  return (
    <>
      <JsonLd data={breadcrumbLd(crumbs)} />
      <section className="mx-auto max-w-[1600px] px-5 pb-16 pt-28 md:px-10 md:pt-36">
        <Breadcrumbs items={crumbs} />
        <div className="mt-12 grid gap-10 md:grid-cols-12">
          <div className="md:col-span-7">
            <p className="eyebrow eyebrow-gold">One workshop · Al Quoz</p>
            <h1 className="display display-xl mt-5">Areas we serve across Dubai</h1>
          </div>
          <div className="lede md:col-span-4 md:col-start-9 md:self-end">
            <p>
              Every car is worked on at a single location: {fullAddress}. We don&apos;t run branches in the
              communities below. They are the parts of Dubai our customers most often drive in from.
            </p>
          </div>
        </div>
      </section>

      <section className="border-t border-line">
        <div className="mx-auto grid max-w-[1600px] gap-px bg-line px-0 md:grid-cols-2 xl:grid-cols-4">
          {areas.map((a) => (
            <div key={a.group} className="bg-ink px-5 py-10 md:px-10">
              <h2 className="eyebrow eyebrow-gold">{a.group}</h2>
              <ul className="mt-6 space-y-3 text-lg text-silver">
                {a.items.map((i) => (
                  <li key={i}>{i}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto grid max-w-[1600px] gap-12 px-5 py-24 md:grid-cols-12 md:px-10">
        <div className="prose-auto md:col-span-6">
          <h2>Getting to the workshop</h2>
          <p>
            The workshop is on 18th Street in Al Quoz Industrial Area 1, the industrial district between Sheikh Zayed
            Road and Al Khail Road. Use the map to get live directions from where you are; journey times change a lot
            with the time of day.
          </p>
          <p>
            Opening hours are {business.hoursLabel}. If you are coming in for a fault, call or WhatsApp first so we can
            tell you whether to drive the car in or arrange recovery.
          </p>
          <h2>Collection and delivery</h2>
          <p>
            Pickup and drop-off can be arranged for many repairs. Availability and any charge depend on your location
            and the job, so send us your area and the car&apos;s details and we&apos;ll confirm. Free pickup and
            drop-off is included with our <Link href="/service-contracts/">service contracts</Link>.
          </p>
          <h2>If the car can&apos;t be driven</h2>
          <p>
            For breakdowns, flat batteries and lockouts see <Link href="/services/roadside-assistance-dubai/">roadside
            assistance</Link>, <Link href="/services/car-towing-dubai/">car towing</Link> and{" "}
            <Link href="/services/jump-start-car-dubai/">jump start</Link>.
          </p>
          <div className="not-prose mt-8 flex flex-wrap gap-3">
            <a href={whatsappLink("Hi Station One Autos, I'm in [area] and would like to ask about collection for my car.")} target="_blank" rel="noopener" className="btn btn-primary">WhatsApp your location</a>
            <a href={telLink} className="btn btn-ghost">Call {business.phone}</a>
          </div>
        </div>
        <div className="md:col-span-5 md:col-start-8">
          <MapEmbed />
          <h2 className="eyebrow mt-10">Popular services</h2>
          <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2 text-silver">
            {services.slice(0, 12).map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}/`} className="link-line">{s.name}</Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
