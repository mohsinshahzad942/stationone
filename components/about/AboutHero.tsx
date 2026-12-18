import Image from "next/image";
import Link from "next/link";
import { brands, services } from "@/lib/catalogue";
import { business } from "@/lib/site";
import { Arrow, ArrowUpRight } from "../Icons";
import Breadcrumbs from "../Breadcrumbs";

/**
 * About page opening: oversized wordmark, a tall workshop photo that melts into the page,
 * a glass name plate, and a stats frame built only from facts on the site.
 */
export default function AboutHero({ h1, lede }: { h1: string; lede: string }) {
  const marks = brands.slice(0, 4).map((b) => b.name);
  return (
    <section className="ab-hero relative overflow-hidden pt-24 md:pt-28">
      <div aria-hidden className="hud-grid pointer-events-none absolute inset-0 opacity-25" />
      <div className="relative mx-auto grid max-w-[1600px] gap-8 px-5 md:px-10 lg:min-h-[880px] lg:grid-cols-12 lg:gap-6">
        {/* left: wordmark, H1, CTA, stats */}
        <div className="relative z-10 flex flex-col lg:col-span-4">
          <Breadcrumbs items={[{ name: "About", href: "/about/" }]} />
          <p aria-hidden className="ab-word display mt-8">
            <span><span>Station</span></span>
            <span><span>One<sup className="mono ab-sup">(Al Quoz)</sup></span></span>
          </p>
          <p className="eyebrow eyebrow-gold ab-in mt-8 flex items-center gap-2" style={{ animationDelay: ".35s" }}>
            <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-champagne" /> (About)
          </p>
          <h1 className="ab-in mt-3 max-w-sm text-xl font-medium leading-snug text-bone md:text-2xl" style={{ animationDelay: ".42s" }}>{h1}</h1>
          <p className="body-copy ab-in mt-3 max-w-sm" style={{ animationDelay: ".5s" }}>{lede}</p>
          <div className="ab-in mt-6" style={{ animationDelay: ".58s" }}>
            <Link href="/contact/" className="btn btn-primary">Book your appointment <Arrow /></Link>
          </div>

          <div className="ab-in mt-10 grid grid-cols-2 gap-2 rounded-md border border-line bg-graphite/60 p-2 lg:mt-auto lg:mb-10" style={{ animationDelay: ".7s" }}>
            <div className="flex flex-col justify-between rounded bg-ink p-4">
              <div>
                <p className="display text-4xl tabular">{brands.length}</p>
                <p className="mono mt-1 text-[0.62rem] uppercase tracking-[0.18em] text-mist">Makes we service</p>
              </div>
              <ul className="mt-4 space-y-1 text-[0.62rem] uppercase tracking-[0.12em] text-silver">
                {marks.map((m) => <li key={m} className="truncate">{m}</li>)}
              </ul>
              <Link href="/brands/" className="mt-4 flex items-center justify-between rounded-sm bg-bone px-3 py-2 text-[0.7rem] font-medium uppercase tracking-[0.14em] text-ink transition-transform hover:-translate-y-px">
                All brands <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
            <div className="relative min-h-[13rem] overflow-hidden rounded">
              <Image src="/media/mclaren-570s-2018-station-one-autos-1.webp" alt="McLaren 570S in the Station One Autos workshop" fill sizes="(min-width:1024px) 14vw, 45vw" className="object-cover" />
              <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-ink/50" />
              <p className="mono absolute inset-x-3 top-3 border-t border-white/30 pt-2 text-[0.58rem] uppercase tracking-[0.18em] text-silver">Workshop feed</p>
              <div className="absolute inset-x-3 bottom-3 text-right">
                <p className="display text-4xl tabular">{services.length}</p>
                <p className="mono text-[0.58rem] uppercase tracking-[0.16em] text-silver">Services under one roof</p>
              </div>
            </div>
          </div>
        </div>

        {/* centre: the photo */}
        <div className="relative -mx-5 h-[470px] md:-mx-10 lg:order-none lg:col-span-4 lg:mx-0 lg:h-auto">
          <div className="ab-photo absolute inset-0">
            <Image
              src="/media/rolls-royce-cullinan-body-work-dubai-station-one-autos-2.webp"
              alt="Rolls-Royce Cullinan under the hexagonal light ceiling at Station One Autos, Al Quoz"
              fill
              priority
              sizes="(min-width:1024px) 34vw, 100vw"
              className="object-cover object-[50%_40%]"
            />
          </div>
          <div className="ab-plate ab-in absolute bottom-[18%] left-1/2 flex w-max -translate-x-1/2 items-center gap-4 rounded-md px-5 py-3" style={{ animationDelay: ".9s" }}>
            <Image src="/brand/station-one-autos-logo.png" alt="" width={120} height={40} className="h-7 w-auto" />
            <span aria-hidden className="h-6 w-px bg-white/25" />
            <span className="mono whitespace-nowrap text-[0.62rem] uppercase tracking-[0.2em] text-silver">Al Quoz · Dubai</span>
          </div>
          <p className="mono ab-in absolute bottom-6 left-0 right-0 text-center text-[0.6rem] uppercase tracking-[0.3em] text-mist" style={{ animationDelay: "1s" }}>
            Real customer car · bodywork
          </p>
        </div>

        {/* right: status, hours, in the bay */}
        <div className="relative z-10 flex flex-col gap-10 lg:col-span-4 lg:items-end lg:pb-10 lg:pt-28">
          <p className="ab-in ab-glass inline-flex w-fit items-center gap-3 rounded-full py-1.5 pl-1.5 pr-4 text-sm" style={{ animationDelay: ".6s" }}>
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-champagne text-ink">
              <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" aria-hidden><path d="M3 8.5l3 3 7-7" fill="none" stroke="currentColor" strokeWidth="2" /></svg>
            </span>
            Independent workshop
          </p>
          <div className="ab-in lg:text-right" style={{ animationDelay: ".7s" }}>
            <p className="display text-3xl md:text-4xl">Open for you</p>
            <p className="mt-2 flex items-center gap-2 text-silver lg:justify-end">
              <span aria-hidden className="h-1.5 w-1.5 animate-pulse rounded-full bg-champagne" /> {business.hoursLabel}
            </p>
            <p className="mono mt-1 text-[0.65rem] uppercase tracking-[0.18em] text-mist">{business.closedLabel}</p>
          </div>
          <Link href="/brands/ferrari-repair-dubai/" className="ab-in group block w-full max-w-sm lg:mt-auto" style={{ animationDelay: ".8s" }}>
            <div className="flex items-end justify-between">
              <div>
                <p className="mono text-[0.62rem] uppercase tracking-[0.18em] text-mist">In the bay</p>
                <p className="mt-1 text-lg font-medium">Ferrari 488 GTB</p>
              </div>
              <p className="mono text-[0.62rem] uppercase tracking-[0.18em] text-mist">[2015]</p>
            </div>
            <div className="relative mt-3 h-48 overflow-hidden rounded-md border border-line">
              <Image src="/media/ferrari-488gtb-2015-station-one-autos-1.webp" alt="Green Ferrari 488 GTB in the Station One Autos workshop" fill sizes="(min-width:1024px) 24rem, 90vw" className="object-cover transition-transform duration-700 group-hover:scale-110" />
              <span className="ab-glass absolute bottom-3 right-3 flex h-10 w-10 items-center justify-center rounded-full transition-transform duration-500 group-hover:-rotate-45">
                <Arrow className="h-4 w-4" />
              </span>
            </div>
            <span aria-hidden className="mt-3 block h-px bg-white/20"><span className="ab-line block h-px bg-champagne" /></span>
          </Link>
        </div>
      </div>

      {/* the bar */}
      <div className="relative border-y border-line bg-ink">
        <div className="mono mx-auto flex max-w-[1600px] items-center justify-between px-5 py-6 text-[0.62rem] uppercase tracking-[0.22em] md:px-10 md:py-8 md:text-xs">
          <span>18th Street <span className="text-mist">· Al Quoz 1</span></span>
          <a href="#manifesto" className="hidden items-center gap-3 sm:flex">
            Scroll down
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-bone text-ink"><Arrow className="h-3.5 w-3.5 rotate-90" /></span>
          </a>
          <span className="text-mist">Dubai, UAE</span>
        </div>
      </div>
    </section>
  );
}
