"use client";
import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { whatsappLink } from "@/lib/site";
import { Arrow, WhatsApp } from "../Icons";

/** Real customer cars photographed in the Station One Autos workshop. */
const slides = [
  {
    car: "McLaren 570S",
    work: "Al Quoz workshop",
    wide: "/media/mclaren-570s-2018-station-one-autos-3.webp",
    tall: "/media/mclaren-570s-2018-station-one-autos-1.webp",
    alt: "White McLaren 570S in the Station One Autos workshop, Al Quoz, Dubai",
  },
  {
    car: "Ferrari 488 GTB",
    work: "Al Quoz workshop",
    wide: "/media/ferrari-488gtb-2015-station-one-autos-1.webp",
    tall: "/media/ferrari-488gtb-2015-station-one-autos-1.webp",
    alt: "Green Ferrari 488 GTB inside the Station One Autos workshop",
  },
  {
    car: "Rolls-Royce",
    work: "Al Quoz workshop",
    wide: "/media/rollsroyce-brands-stationoneautos2-1.webp",
    tall: "/media/rollsroyce-brands-stationoneautos2-1.webp",
    alt: "White Rolls-Royce with the bonnet open on the workshop floor at Station One Autos",
  },
  {
    car: "Lamborghini Urus Performante",
    work: "Carbon fibre works",
    wide: "/media/lamborghini-urus-perfomante-carbon-works-station-one-autos-dubai-4.webp",
    tall: "/media/lamborghini-urus-perfomante-carbon-works-station-one-autos-dubai-4.webp",
    alt: "White Lamborghini Urus Performante under the hexagonal LED ceiling at Station One Autos",
  },
];

const DURATION = 6500;

/**
 * Full-screen hero of real cars from the workshop. Each change is revealed by a blue scan line;
 * the photo drifts slowly and follows the mouse a little. Reduced motion: no auto-play or drift.
 */
export default function Hero() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const frame = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setTimeout(() => setIndex((i) => (i + 1) % slides.length), DURATION);
    return () => window.clearTimeout(id);
  }, [index, paused]);

  const onMove = useCallback((e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || !frame.current) return;
    const x = (e.clientX / window.innerWidth - 0.5) * -18;
    const y = (e.clientY / window.innerHeight - 0.5) * -10;
    frame.current.style.setProperty("--mx", `${x}px`);
    frame.current.style.setProperty("--my", `${y}px`);
  }, []);

  const s = slides[index];
  return (
    <section aria-labelledby="hero-title" className="relative h-[100svh] min-h-[620px] overflow-hidden" onPointerMove={onMove}>
      {/* Photos */}
      <div ref={frame} className="absolute inset-0" style={{ transform: "translate3d(var(--mx,0),var(--my,0),0) scale(1.04)", transition: "transform 0.8s cubic-bezier(.2,.7,.1,1)" }}>
        {slides.map((sl, k) => {
          const shown = k === index;
          const prev = k === (index - 1 + slides.length) % slides.length;
          return (
            <div
              key={sl.car}
              aria-hidden={!shown}
              className={`absolute inset-0 ${shown ? "z-10 hero-scan-in" : prev ? "z-0" : "z-0 opacity-0"}`}
            >
              <Image src={sl.wide} alt={shown ? sl.alt : ""} fill priority={k === 0} sizes="100vw" className={`hidden object-cover md:block ${shown ? "hero-drift" : ""}`} />
              <Image src={sl.tall} alt={shown ? sl.alt : ""} fill priority={k === 0} sizes="100vw" className={`object-cover md:hidden ${shown ? "hero-drift" : ""}`} />
            </div>
          );
        })}
        <div key={index} aria-hidden className="hero-scan-bar pointer-events-none absolute inset-y-0 z-20 w-[2px]" />
      </div>

      {/* Futuristic overlays */}
      <div aria-hidden className="pointer-events-none absolute inset-0 z-20 bg-gradient-to-r from-ink via-ink/70 to-ink/10" />
      <div aria-hidden className="pointer-events-none absolute inset-0 z-20 bg-gradient-to-t from-ink via-transparent to-ink/60" />
      <div aria-hidden className="pointer-events-none absolute inset-0 z-20 hud-grid opacity-50" />

      {/* Content */}
      <div className="relative z-30 mx-auto flex h-full max-w-[1600px] flex-col justify-between px-5 pb-24 pt-28 md:px-10 md:pb-16 md:pt-36">
        <div>
          <p className="eyebrow eyebrow-gold fade-up">Al Quoz Industrial Area 1 · Dubai</p>
          <h1 id="hero-title" className="display display-xl mt-5 max-w-[13ch]">
            <span className="line-mask"><span>Luxury car</span></span>
            <span className="line-mask"><span>repair, done</span></span>
            <span className="line-mask"><span className="serif-accent">properly.</span></span>
          </h1>
          <p className="lede fade-up mt-8 max-w-md">Independent workshop for luxury and performance cars. Diagnosis first, clear quote, then the repair.</p>
          <div className="fade-up mt-10 flex flex-wrap gap-3">
            <Link href="/contact/#book" className="btn btn-primary">Book Your Appointment <Arrow /></Link>
            <a href={whatsappLink()} target="_blank" rel="noopener" className="btn btn-ghost"><WhatsApp className="h-[18px] w-[18px]" /> WhatsApp Our Experts</a>
          </div>
        </div>

        {/* HUD: which real car is on screen */}
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="hud-corners border border-line bg-ink/50 px-4 py-3 backdrop-blur-sm" aria-live="polite">
            <p className="mono flex items-center gap-2 text-[0.65rem] uppercase tracking-[0.2em] text-champagne">
              <span className="blink h-1.5 w-1.5 rounded-full bg-champagne" /> In our bay now · {String(index + 1).padStart(2, "0")}/{String(slides.length).padStart(2, "0")}
            </p>
            <p className="mt-2 text-lg font-medium text-bone md:text-xl">{s.car}</p>
            <p className="mono text-[0.68rem] uppercase tracking-[0.16em] text-mist">{s.work} · real customer car</p>
          </div>
          <div className="flex items-center gap-2" role="group" aria-label="Choose photo">
            {slides.map((sl, k) => (
              <button
                key={sl.car}
                type="button"
                onClick={() => {
                  setIndex(k);
                  setPaused(true);
                }}
                aria-label={`Show ${sl.car}`}
                aria-pressed={k === index}
                className="group grid h-11 w-12 place-items-center"
              >
                <span className={`block h-[3px] w-10 overflow-hidden rounded-full bg-line`}>
                  <span
                    key={k === index ? `on-${index}` : "off"}
                    className={`block h-full bg-champagne ${k === index ? (paused ? "w-full" : "hero-progress") : k < index ? "w-full opacity-40" : "w-0"}`}
                    style={{ animationDuration: `${DURATION}ms` }}
                  />
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
