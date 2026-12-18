import Image from "next/image";
import Link from "next/link";
import { whatsappLink, business, telLink } from "@/lib/site";
import { Arrow, WhatsApp } from "./Icons";

export default function CtaBand({
  title = "Tell us what your car is doing.",
  text = "Share the make, model and symptoms. We'll inspect it, explain what we find and give you a quote before any work begins.",
  image = "/media/rollsroyce-brands-stationoneautos2-1.webp",
  whatsappText,
}: { title?: string; text?: string; image?: string; whatsappText?: string }) {
  return (
    <section className="relative isolate overflow-hidden border-y border-line">
      <Image src={image} alt="" fill sizes="100vw" className="-z-10 object-cover opacity-35" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-ink via-ink/85 to-ink/40" />
      <div className="mx-auto grid max-w-[1600px] gap-10 px-5 py-24 md:grid-cols-12 md:px-10 md:py-32">
        <div className="md:col-span-7">
          <p className="eyebrow eyebrow-gold">Appointments</p>
          <h2 className="display display-l mt-5">{title}</h2>
          <p className="lede mt-6 max-w-xl">{text}</p>
        </div>
        <div className="flex flex-col justify-end gap-3 md:col-span-4 md:col-start-9">
          <Link href="/contact/#book" className="btn btn-primary justify-between">Book Your Appointment <Arrow /></Link>
          <a href={whatsappLink(whatsappText)} target="_blank" rel="noopener" className="btn btn-ghost justify-between">WhatsApp Our Experts <WhatsApp className="h-5 w-5" /></a>
          <a href={telLink} className="mt-3 text-sm text-mist tabular hover:text-bone">or call {business.phone} · {business.hoursLabel}</a>
        </div>
      </div>
    </section>
  );
}
