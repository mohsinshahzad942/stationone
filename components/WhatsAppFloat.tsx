import { whatsappLink, telLink } from "@/lib/site";
import { WhatsApp, Phone } from "./Icons";

/** Persistent contact: floating WhatsApp on all sizes, plus a call / WhatsApp bar on small screens. */
export default function WhatsAppFloat() {
  return (
    <>
      <a
        href={whatsappLink()}
        target="_blank"
        rel="noopener"
        aria-label="Chat with Station One Autos on WhatsApp"
        className="group fixed bottom-6 right-6 z-40 hidden h-14 items-center gap-0 overflow-hidden rounded-full bg-[#18743f] px-4 text-white shadow-[0_10px_40px_-10px_rgba(0,0,0,.8)] transition-all hover:-translate-y-0.5 hover:gap-3 focus-visible:gap-3 md:flex"
      >
        <WhatsApp className="h-6 w-6" />
        <span className="block max-w-0 overflow-hidden whitespace-nowrap text-sm font-semibold tracking-wide transition-[max-width] duration-300 group-hover:max-w-48 group-focus-visible:max-w-48">WhatsApp Our Experts</span>
      </a>
      <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 border-t border-line bg-ink/92 backdrop-blur-xl md:hidden" style={{ paddingBottom: "env(safe-area-inset-bottom)" }}>
        <a href={telLink} className="flex h-14 items-center justify-center gap-2 text-sm font-semibold tracking-wide">
          <Phone className="h-[18px] w-[18px]" /> Call
        </a>
        <a href={whatsappLink()} target="_blank" rel="noopener" className="flex h-14 items-center justify-center gap-2 bg-[#18743f] text-sm font-semibold tracking-wide text-white">
          <WhatsApp className="h-5 w-5" /> WhatsApp
        </a>
      </div>
    </>
  );
}
