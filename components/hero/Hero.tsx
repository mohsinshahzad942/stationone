"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { whatsappLink } from "@/lib/site";
import { Arrow, WhatsApp } from "../Icons";

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

/**
 * Pinned scroll hero: the workshop's roller shutter, with the Station One Autos logo on it, rolls up
 * as you scroll. Behind it a real customer car waits in the dark bay; the lights flicker on and the
 * headline appears. With reduced motion everything is shown open and lit.
 */
export default function Hero() {
  const section = useRef<HTMLElement>(null);
  const shutter = useRef<HTMLDivElement>(null);
  const photo = useRef<HTMLDivElement>(null);
  const glow = useRef<HTMLDivElement>(null);
  const copy = useRef<HTMLDivElement>(null);
  const cue = useRef<HTMLDivElement>(null);
  const ctas = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = section.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let intro = 0; // small automatic lift on load, so the visitor sees the shutter can open
    const start = performance.now();

    const render = () => {
      const r = el.getBoundingClientRect();
      const total = r.height - window.innerHeight;
      const p = reduced ? 1 : total > 0 ? clamp(-r.top / total) : 1;
      const up = Math.max(intro, ease(clamp(p / 0.58)));
      const lit = clamp((p - 0.46) / 0.2);
      // a fluorescent-tube flicker while the lights come on
      const flick = lit > 0 && lit < 0.55 ? (Math.sin(lit * 70) > 0.2 ? 1 : 0.35) : 1;
      const light = 0.16 + 0.84 * lit * flick;
      const text = ease(clamp((p - 0.6) / 0.2));

      if (shutter.current) shutter.current.style.transform = `translate3d(0, ${-up * 100}%, 0)`;
      if (photo.current) {
        photo.current.style.filter = `brightness(${light}) saturate(${0.5 + 0.5 * lit})`;
        photo.current.style.transform = `scale(${1.12 - 0.12 * up})`;
      }
      if (glow.current) glow.current.style.opacity = String(lit * flick);
      if (copy.current) {
        copy.current.style.opacity = String(text);
        copy.current.style.transform = `translate3d(0, ${(1 - text) * 30}px, 0)`;
      }
      if (ctas.current) {
        ctas.current.style.opacity = String(text);
        ctas.current.style.pointerEvents = text > 0.5 ? "auto" : "none";
      }
      if (cue.current) cue.current.style.opacity = String(1 - clamp(p / 0.15));
    };

    const introTick = (now: number) => {
      const t = clamp((now - start - 500) / 1400);
      intro = 0.1 * ease(t);
      render();
      if (t < 1) raf = requestAnimationFrame(introTick);
    };
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(render);
    };

    if (reduced || window.scrollY > 0) render();
    else raf = requestAnimationFrame(introTick);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <section ref={section} aria-labelledby="hero-title" className="garage relative h-[230svh] motion-reduce:h-[100svh]">
      <div className="sticky top-0 h-[100svh] min-h-[600px] overflow-hidden bg-ink">
        {/* wall, downlight and floor */}
        <div aria-hidden className="garage-wall absolute inset-0" />
        <div aria-hidden className="garage-floor absolute inset-x-0 bottom-0" />

        {/* the bay */}
        <div className="garage-frame absolute">
          <div className="garage-opening absolute inset-0 overflow-hidden">
            <div ref={photo} className="absolute inset-0 will-change-transform" style={{ filter: "brightness(.16) saturate(.5)", transform: "scale(1.12)" }}>
              <Image
                src="/media/hero/rolls-royce-cullinan-garage-bay.webp"
                alt="Rolls-Royce Cullinan, a real customer car, parked in the Station One Autos bay under the hexagonal light ceiling"
                fill
                priority
                sizes="(min-width:768px) 80vw, 1px"
                className="hidden object-cover object-[50%_60%] md:block"
              />
              <Image
                src="/media/rolls-royce-cullinan-body-work-dubai-station-one-autos-2.webp"
                alt="Rolls-Royce Cullinan, a real customer car, parked in the Station One Autos bay under the hexagonal light ceiling"
                fill
                priority
                sizes="(max-width:767px) 100vw, 1px"
                className="object-cover object-[50%_60%] md:hidden"
              />
            </div>
            <div ref={glow} aria-hidden className="garage-glow pointer-events-none absolute inset-0" style={{ opacity: 0 }} />
            <div aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-b from-ink/60 via-transparent to-ink/30" />

            {/* headline, revealed when the lights come on */}
            <div ref={copy} className="absolute inset-x-0 top-[9%] px-5 text-center md:top-[7%]" style={{ opacity: 0 }}>
              <p className="eyebrow eyebrow-gold">Al Quoz Industrial Area 1 · Dubai</p>
              <h1 id="hero-title" className="display garage-title mx-auto mt-4">
                Luxury car repair, <span className="serif-accent">done properly.</span>
              </h1>
            </div>

            {/* roller shutter */}
            <div ref={shutter} aria-hidden className="garage-shutter absolute inset-0 will-change-transform">
              <div className="absolute inset-0 grid place-items-center">
                <Image src="/brand/station-one-autos-logo.png" alt="" width={520} height={180} priority className="garage-logo w-[62%] max-w-[460px]" />
              </div>
              <div className="garage-rail absolute inset-x-0 bottom-0" />
            </div>
          </div>
          <div aria-hidden className="garage-header absolute inset-x-0" />
        </div>

        {/* scroll cue, then calls to action */}
        <div ref={cue} className="pointer-events-none absolute inset-x-0 bottom-[calc(64px+5%)] z-10 text-center md:bottom-[6%]">
          <p className="mono text-[0.68rem] uppercase tracking-[0.3em] text-silver">Scroll to open</p>
          <svg viewBox="0 0 24 24" aria-hidden className="garage-bounce mx-auto mt-2 h-4 w-4 fill-none stroke-silver" strokeWidth="1.5"><path d="M6 9l6 6 6-6" /></svg>
        </div>
        <div ref={ctas} className="absolute inset-x-0 bottom-[calc(64px+3%)] z-10 flex flex-wrap justify-center gap-3 px-5 md:bottom-[5%]" style={{ opacity: 0 }}>
          <Link href="/contact/#book" className="btn btn-primary">Book Your Appointment <Arrow /></Link>
          <a href={whatsappLink()} target="_blank" rel="noopener" className="btn btn-ghost hidden bg-ink/40 backdrop-blur sm:inline-flex"><WhatsApp className="h-[18px] w-[18px]" /> WhatsApp Our Experts</a>
        </div>
      </div>
    </section>
  );
}
