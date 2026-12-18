import type { Faq } from "@/lib/content";
import { Plus } from "./Icons";

export default function FaqList({ faqs, title = "Questions we're asked", eyebrow = "FAQ", id = "faq" }: { faqs: Faq[]; title?: string; eyebrow?: string; id?: string }) {
  if (!faqs.length) return null;
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="mx-auto max-w-[1600px] px-5 py-24 md:px-10 md:py-32">
      <div className="grid gap-10 md:grid-cols-12">
        <div className="md:col-span-4">
          <p className="eyebrow eyebrow-gold">{eyebrow}</p>
          <h2 id={`${id}-title`} className="display display-m mt-4 max-w-[12ch]">{title}</h2>
        </div>
        <div className="md:col-span-8">
          <ul className="border-t border-line">
            {faqs.map((f, i) => (
              <li key={i} className="border-b border-line">
                <details className="group">
                  <summary className="flex items-start justify-between gap-6 py-6 text-left">
                    <h3 className="text-lg font-medium leading-snug text-bone md:text-xl">{f.q}</h3>
                    <Plus className="faq-icon mt-1 h-5 w-5 shrink-0 text-champagne" />
                  </summary>
                  <p className="max-w-3xl pb-7 leading-relaxed text-silver">{f.a}</p>
                </details>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
