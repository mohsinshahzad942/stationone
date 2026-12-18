import Breadcrumbs from "@/components/Breadcrumbs";
import EnquiryForm from "@/components/EnquiryForm";
import MapEmbed from "@/components/MapEmbed";
import { Phone, WhatsApp, Pin, ArrowUpRight } from "@/components/Icons";
import { getPage } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { business, fullAddress, telLink, whatsappLink } from "@/lib/site";

const doc = getPage("/contact/")!;
export const metadata = pageMetadata({ title: doc.title, description: doc.description, path: "/contact/" });

type Props = { searchParams: Promise<{ service?: string; plan?: string }> };

export default async function ContactPage({ searchParams }: Props) {
  const sp = await searchParams;
  return (
    <>
      <section className="border-b border-line pt-28 md:pt-36">
        <div className="mx-auto max-w-[1600px] px-5 pb-16 md:px-10 md:pb-20">
          <Breadcrumbs items={[{ name: "Contact", href: "/contact/" }]} />
          <h1 className="display display-xl mt-12 max-w-[12ch]">Contact <span className="serif-accent text-champagne">Station One Autos</span></h1>
          <p className="lede mt-8 max-w-2xl">Book a car service or repair at our workshop in Al Quoz Industrial Area 1, Dubai. Call, WhatsApp, email or send the form below.</p>
        </div>
      </section>

      <section aria-label="Contact details" className="border-b border-line">
        <ul className="mx-auto grid max-w-[1600px] gap-px bg-line md:grid-cols-4">
          <li className="bg-ink">
            <a href={telLink} className="flex h-full flex-col gap-3 p-8 hover:bg-graphite">
              <Phone className="h-6 w-6 text-champagne" />
              <span className="eyebrow">Call</span>
              <span className="text-xl tabular">{business.phone}</span>
              <span className="text-sm text-mist tabular">Also: {business.phoneSecondary}</span>
            </a>
          </li>
          <li className="bg-ink">
            <a href={whatsappLink()} target="_blank" rel="noopener" className="flex h-full flex-col gap-3 p-8 hover:bg-graphite">
              <WhatsApp className="h-6 w-6 text-champagne" />
              <span className="eyebrow">WhatsApp</span>
              <span className="text-xl">Message our experts</span>
              <span className="text-sm text-mist">Fastest for photos and quotes</span>
            </a>
          </li>
          <li className="bg-ink">
            <a href={`mailto:${business.email}`} className="flex h-full flex-col gap-3 p-8 hover:bg-graphite">
              <ArrowUpRight className="h-6 w-6 text-champagne" />
              <span className="eyebrow">Email</span>
              <span className="text-xl break-all">{business.email}</span>
            </a>
          </li>
          <li className="bg-ink">
            <a href={business.mapsUrl} target="_blank" rel="noopener" className="flex h-full flex-col gap-3 p-8 hover:bg-graphite">
              <Pin className="h-6 w-6 text-champagne" />
              <span className="eyebrow">Workshop</span>
              <span className="text-xl leading-snug">{fullAddress}</span>
              <span className="text-sm text-mist">{business.hoursLabel} · {business.closedLabel}</span>
            </a>
          </li>
        </ul>
      </section>

      <section id="book" aria-labelledby="book-title" className="mx-auto grid max-w-[1600px] gap-14 px-5 py-20 md:px-10 md:py-28 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="eyebrow eyebrow-gold">Appointment &amp; pickup enquiry</p>
          <h2 id="book-title" className="display display-m mt-5">Book your appointment</h2>
          <p className="body-copy mt-6 max-w-md">
            Choose the service, tell us about the car and whether you would like it collected from your home or office. We confirm by your preferred method during opening hours.
          </p>
          <dl className="mt-10 grid grid-cols-[8rem_1fr] gap-y-4 border-t border-line pt-8 text-sm">
            <dt className="text-mist">Opening hours</dt>
            <dd>{business.hoursLabel}<br /><span className="text-mist">{business.closedLabel}</span></dd>
            <dt className="text-mist">Address</dt>
            <dd>{fullAddress}</dd>
          </dl>
          <MapEmbed className="mt-10 aspect-[4/3]" />
        </div>
        <div className="lg:col-span-6 lg:col-start-7">
          <EnquiryForm defaultService={sp.service || ""} />
          {sp.plan && <p className="mt-6 text-sm text-mist">Enquiring about the {sp.plan.replace(/\D/g, "")} cylinder service contract. Add your car&apos;s details in the message.</p>}
        </div>
      </section>
    </>
  );
}
