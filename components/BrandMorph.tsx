"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Arrow } from "./Icons";

/** Real cars photographed in the Station One Autos workshop. */
const cars = [
  {
    brand: "Lamborghini",
    model: "Urus Performante",
    work: "Carbon fibre works",
    src: "/media/lamborghini-urus-perfomante-carbon-works-station-one-autos-dubai-4.webp",
    alt: "White Lamborghini Urus Performante under the hexagonal lights of the Station One Autos workshop, Al Quoz",
    href: "/brands/lamborghini-service-center-dubai/",
  },
  {
    brand: "Porsche",
    model: "911 GT3 RS",
    work: "Servicing & repair",
    src: "/media/porsche-gt3-rs-autobiography-station-one-autos-1-1.webp",
    alt: "White Porsche 911 GT3 RS with carbon bonnet in the Station One Autos workshop, Dubai",
    href: "/brands/porsche-repair-service-dubai/",
  },
  {
    brand: "BMW",
    model: "X5 · 2019",
    work: "Servicing & repair",
    src: "/media/bmw-x5-2019-station-one-autos-2.webp",
    alt: "White 2019 BMW X5 on a lift at Station One Autos, Al Quoz",
    href: "/brands/bmw-car-service-dubai/",
  },
];

/**
 * Pinned scroll sequence: one real customer car turns into the next with a light-sweep wipe.
 * Without JavaScript or with reduced motion it shows the first car and the list stays usable.
 */
export default function BrandMorph() {
  const section = useRef<HTMLElement>(null);
  const layers = useRef<(HTMLDivElement | null)[]>([]);
  const sweep = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const el = section.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    const render = () => {
      const r = el.getBoundingClientRect();
      const total = r.height - window.innerHeight;
      const p = total > 0 ? Math.min(1, Math.max(0, -r.top / total)) : 0;
      const f = p * (cars.length - 1); // 0 .. 2
      const i = Math.min(cars.length - 2, Math.floor(f));
      // hold each car for a moment, then transition
      const raw = f - i;
      const t = reduced ? (raw > 0.5 ? 1 : 0) : Math.min(1, Math.max(0, (raw - 0.25) / 0.5));
      const ease = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
      layers.current.forEach((layer, k) => {
        if (!layer) return;
        if (k < i) {
          layer.style.clipPath = "inset(0 0 0 0)";
          layer.style.opacity = "0";
        } else if (k === i) {
          layer.style.opacity = "1";
          layer.style.clipPath = "inset(0 0 0 0)";
          layer.style.transform = `scale(${1 + ease * 0.08})`;
          layer.style.filter = `brightness(${1 - ease * 0.55}) blur(${ease * 2}px)`;
        } else if (k === i + 1) {
          layer.style.opacity = "1";
          layer.style.clipPath = `inset(0 0 0 ${(1 - ease) * 100}%)`;
          layer.style.transform = `scale(${1.12 - ease * 0.12})`;
          layer.style.filter = "none";
        } else {
          layer.style.opacity = "0";
        }
      });
      if (sweep.current) {
        sweep.current.style.left = `${(1 - ease) * 100}%`;
        sweep.current.style.opacity = ease > 0.01 && ease < 0.99 ? "1" : "0";
      }
      setIndex(Math.round(f));
    };
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(render);
    };
    render();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const car = cars[index];
  return (
    <section ref={section} aria-labelledby="morph-title" className="relative h-[260svh] border-t border-line md:h-[320vh]">
      <div className="sticky top-0 flex h-[100svh] items-center overflow-hidden">
        <div className="relative mx-auto grid h-full w-full max-w-[1600px] items-end px-5 pb-24 pt-24 md:grid-cols-12 md:items-center md:gap-10 md:px-10 md:pb-10">
          <div className="relative z-10 md:col-span-5">
            <div aria-hidden className="absolute -inset-x-5 -bottom-24 -top-16 -z-10 bg-gradient-to-t from-ink via-ink/85 to-transparent md:hidden" />
            <p className="eyebrow eyebrow-gold">In our bays · real customer cars</p>
            <h2 id="morph-title" className="sr-only">Lamborghini, Porsche and BMW cars serviced at Station One Autos</h2>
            <div aria-live="polite" className="mt-5 md:mt-8">
              <p key={car.brand} className="display display-l fade-up" style={{ animationDelay: "0s" }}>{car.brand}</p>
              <p className="serif-accent mt-2 text-3xl text-champagne md:text-5xl">{car.model}</p>
              <p className="body-copy mt-5 hidden md:block">{car.work} at our Al Quoz workshop. Every car on this page was photographed in our bays.</p>
              <Link href={car.href} className="link-line mt-6 inline-flex items-center gap-2 text-sm uppercase tracking-[0.18em]">
                {car.brand} service <Arrow />
              </Link>
            </div>
            <ol className="mt-8 hidden gap-3 md:flex" aria-label="Cars in this sequence">
              {cars.map((c, k) => (
                <li key={c.brand} className={`h-px w-16 transition-colors duration-500 ${k <= index ? "bg-champagne" : "bg-line"}`}>
                  <span className="sr-only">{`${c.brand} ${c.model}`}</span>
                </li>
              ))}
            </ol>
          </div>
          <div className="absolute inset-0 md:relative md:inset-auto md:col-span-6 md:col-start-7 md:h-[80vh]">
            <div className="relative h-full w-full overflow-hidden bg-graphite md:rounded-sm">
              {cars.map((c, k) => (
                <div
                  key={c.src}
                  ref={(n) => {
                    layers.current[k] = n;
                  }}
                  className="absolute inset-0 will-change-transform"
                  style={{ opacity: k === 0 ? 1 : 0 }}
                >
                  <Image src={c.src} alt={c.alt} fill sizes="(min-width:768px) 50vw, 100vw" className="object-cover" />
                </div>
              ))}
              <div ref={sweep} aria-hidden className="pointer-events-none absolute inset-y-0 w-px bg-champagne opacity-0 shadow-[0_0_24px_6px_rgba(201,164,106,0.55)]" />
              <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-ink/70 to-transparent" />
              <p className="absolute right-4 top-20 text-[0.68rem] md:bottom-6 md:left-6 md:right-auto md:top-auto uppercase tracking-[0.24em] text-silver ">
                <span className="tabular text-champagne">{String(index + 1).padStart(2, "0")}</span> / {String(cars.length).padStart(2, "0")} · Station One Autos, Al Quoz
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
