import Image from "next/image";
import type { Block, Section } from "@/lib/content";

type Part = { intro: string[]; items: { title: string; text: string }[] };

/** Splits a migrated section into its lead paragraphs and its h3 + paragraph pairs. */
function parts(blocks: Block[]): Part {
  const out: Part = { intro: [], items: [] };
  for (const b of blocks) {
    if (b.t === "h3") out.items.push({ title: b.x, text: "" });
    else if (b.t === "p") {
      const last = out.items[out.items.length - 1];
      if (last && !last.text) last.text = b.x;
      else if (!out.items.length) out.intro.push(b.x);
    }
  }
  return out;
}

const icons = [
  // technician, diagnostics, customer
  <path key="a" d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-7 9a7 7 0 0 1 14 0" />,
  <path key="b" d="M3 12h4l2-5 4 10 2-5h6" />,
  <path key="c" d="M12 21s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 11c0 5.6-7 10-7 10Z" />,
];

/**
 * The About page's migrated copy, every word kept, laid out as: a four-step process,
 * story and expertise beside a sticky workshop photo, the mission as a statement, and the trust points.
 */
export default function AboutStory({ lead, sections }: { lead?: string; sections: Section[] }) {
  const find = (re: RegExp) => sections.find((s) => re.test(s.heading));
  const approach = find(/approach/i);
  const story = find(/story/i);
  const expertise = find(/expertise/i);
  const mission = find(/mission/i);
  const trust = find(/trust/i);
  const used = new Set([approach, story, expertise, mission, trust]);
  const rest = sections.filter((s) => !used.has(s));
  const a = approach && parts(approach.blocks);
  const t = trust && parts(trust.blocks);
  const missionP = mission ? parts(mission.blocks).intro : [];
  const m0 = missionP[0] ?? "";
  const cut = m0.search(/\bprioriti[sz]es\b/);
  const missionHead = cut > 0 ? m0.slice(0, cut) : m0;
  const missionTail = cut > 0 ? [m0.slice(cut)] : [];

  return (
    <>
      {/* process */}
      {approach && a && (
        <section aria-labelledby="ab-approach" className="relative border-t border-line py-24 md:py-32">
          <div className="mx-auto max-w-[1600px] px-5 md:px-10">
            <div className="reveal grid gap-8 md:grid-cols-12">
              <div className="md:col-span-5">
                <p className="eyebrow eyebrow-gold">01 · How we work</p>
                <h2 id="ab-approach" className="display display-m mt-4">{approach.heading}</h2>
              </div>
              <div className="body-copy space-y-4 md:col-span-6 md:col-start-7 md:pt-10">
                {lead && <p className="text-bone">{lead}</p>}
                {a.intro.map((p, i) => <p key={i}>{p}</p>)}
              </div>
            </div>
            <ol className="relative mt-16 grid gap-10 md:mt-24 md:grid-cols-4 md:gap-6">
              <span aria-hidden className="glow-line absolute left-0 right-0 top-6 hidden h-px md:block" />
              {a.items.map((s, i) => (
                <li key={s.title} className={`reveal reveal-delay-${Math.min(i, 3)} relative`}>
                  <span className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full border border-champagne/60 bg-ink font-mono text-sm text-champagne shadow-[0_0_24px_rgb(77_141_255/.35)]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-6 text-xl font-medium">{s.title}</h3>
                  <p className="body-copy mt-3">{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}

      {/* story + expertise beside a sticky photo */}
      {(story || expertise) && (
        <section className="border-t border-line py-24 md:py-32">
          <div className="mx-auto grid max-w-[1600px] gap-12 px-5 md:grid-cols-12 md:px-10">
            <div className="md:col-span-5">
              <div className="hud-corners relative aspect-[4/5] overflow-hidden rounded-sm md:sticky md:top-28">
                <Image src="/media/rolls-royce-ghost-2019-body-works-station-one-autos-dubai.webp" alt="2019 Rolls-Royce Ghost during bodywork at Station One Autos, Al Quoz" fill sizes="(min-width:768px) 40vw, 100vw" className="object-cover" />
                <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent" />
                <p className="mono absolute bottom-4 left-4 text-[0.62rem] uppercase tracking-[0.2em] text-silver">Rolls-Royce Ghost · bodywork</p>
              </div>
            </div>
            <div className="space-y-20 md:col-span-6 md:col-start-7 md:space-y-28 md:pt-6">
              {[story, expertise].filter(Boolean).map((s, i) => (
                <article key={s!.heading} className="reveal" aria-labelledby={`ab-s${i}`}>
                  <p className="eyebrow eyebrow-gold">{String(i + 2).padStart(2, "0")} · {i === 0 ? "Where we come from" : "What we know"}</p>
                  <h2 id={`ab-s${i}`} className="display display-m mt-4">{s!.heading}</h2>
                  <div className="body-copy mt-6 space-y-4">
                    {parts(s!.blocks).intro.map((p, k) => <p key={k} className={k === 0 ? "text-silver" : ""}>{p}</p>)}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* mission as a statement over a photo */}
      {mission && (
        <section aria-labelledby="ab-mission" className="relative overflow-hidden border-t border-line">
          <Image src="/media/rollsroyce-brands-stationoneautos5.webp" alt="" fill sizes="100vw" className="object-cover opacity-30" />
          <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-ink via-ink/85 to-ink/40" />
          <div className="relative mx-auto max-w-[1600px] px-5 py-28 md:px-10 md:py-40">
            <p className="eyebrow eyebrow-gold">04 · Why we do it</p>
            <h2 id="ab-mission" className="sr-only">{mission.heading}</h2>
            <p className="reveal display mt-6 max-w-5xl text-3xl leading-[1.1] md:text-6xl">
              {missionHead} <span className="serif-accent">{missionTail.join(" ")}</span>
            </p>
            {missionP.slice(1).map((p, i) => <p key={i} className="reveal body-copy mt-10 max-w-2xl text-silver">{p}</p>)}
          </div>
        </section>
      )}

      {/* trust points */}
      {trust && t && (
        <section aria-labelledby="ab-trust" className="border-t border-line py-24 md:py-32">
          <div className="mx-auto max-w-[1600px] px-5 md:px-10">
            <div className="reveal grid gap-8 md:grid-cols-12">
              <div className="md:col-span-6">
                <p className="eyebrow eyebrow-gold">05 · Why customers come back</p>
                <h2 id="ab-trust" className="display display-m mt-4">{trust.heading}</h2>
              </div>
              <div className="body-copy space-y-4 md:col-span-5 md:col-start-8 md:pt-10">{t.intro.map((p, i) => <p key={i}>{p}</p>)}</div>
            </div>
            <ul className="mt-14 grid gap-px overflow-hidden rounded-md border border-line bg-line md:grid-cols-3">
              {t.items.map((s, i) => (
                <li key={s.title} className={`reveal reveal-delay-${Math.min(i, 3)} group relative bg-ink p-8 transition-colors duration-500 hover:bg-graphite md:p-10`}>
                  <svg viewBox="0 0 24 24" aria-hidden className="h-8 w-8 fill-none stroke-champagne" strokeWidth="1.4">{icons[i % icons.length]}</svg>
                  <h3 className="mt-10 text-xl font-medium">{s.title}</h3>
                  <p className="body-copy mt-3">{s.text}</p>
                  <span aria-hidden className="absolute bottom-0 left-0 h-px w-0 bg-champagne transition-all duration-700 group-hover:w-full" />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {rest.length > 0 && (
        <div className="mx-auto max-w-[1600px] px-5 py-16 md:px-10">
          {rest.map((s) => (
            <section key={s.heading} className="mt-12">
              <h2 className="display display-m">{s.heading}</h2>
              {parts(s.blocks).intro.map((p, i) => <p key={i} className="body-copy mt-4">{p}</p>)}
            </section>
          ))}
        </div>
      )}
    </>
  );
}
