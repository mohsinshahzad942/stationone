"use client";
import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { Arrow } from "./Icons";

/** Real customer cars photographed in the Station One Autos workshop. */
const cars: { brand: string; model: string; text: string; src: string; alt: string; href: string; cta?: string }[] = [
  {
    brand: "Lamborghini",
    model: "Urus · 2023",
    text: "Servicing, diagnostics and repair for the Urus and the rest of the Lamborghini range, in our Al Quoz workshop.",
    src: "/media/lamborghini-urus-2023-1.webp",
    alt: "Red 2023 Lamborghini Urus in the Station One Autos workshop, Al Quoz",
    href: "/brands/lamborghini-service-center-dubai/",
  },
  {
    brand: "Porsche",
    model: "911 GT3 RS",
    text: "From track-focused GT cars to the Cayenne and Macan: fault finding, servicing and mechanical repair.",
    src: "/media/porsche-gt3-rs-autobiography-station-one-autos-1-1.webp",
    alt: "White Porsche 911 GT3 RS with carbon bonnet in the Station One Autos workshop",
    href: "/brands/porsche-repair-service-dubai/",
  },
  {
    brand: "Ferrari",
    model: "488 GTB · 2015",
    text: "Mid-engine Ferraris need the right tools and patience. Diagnosis first, then a clear quote before any work.",
    src: "/media/ferrari-488gtb-2015-station-one-autos-3.webp",
    alt: "Green 2015 Ferrari 488 GTB inside the Station One Autos workshop",
    href: "/brands/ferrari-repair-dubai/",
  },
  {
    brand: "McLaren",
    model: "570S · 2018",
    text: "Carbon-tub supercars serviced and repaired by a team that works on them every week.",
    src: "/media/mclaren-570s-2018-station-one-autos-4.webp",
    alt: "White 2018 McLaren 570S in the Station One Autos workshop",
    href: "/brands/mclaren-service-repair-dubai/",
  },
  {
    brand: "Rolls-Royce",
    model: "Ghost · 2019",
    text: "Ghost, Wraith, Dawn and Cullinan: suspension, electrical, bodywork and scheduled servicing.",
    src: "/media/rolls-royce-ghost-2019.webp",
    alt: "Dark blue 2019 Rolls-Royce Ghost in the Station One Autos workshop",
    href: "/brands/rolls-royce-service-dubai/",
  },
  {
    brand: "Rolls-Royce",
    model: "Cullinan · bodywork",
    text: "Bodywork and paint finished under our hexagonal light ceiling, so every panel is checked in even light.",
    src: "/media/rolls-royce-cullinan-body-work-dubai-station-one-autos-2.webp",
    alt: "Silver Rolls-Royce Cullinan after bodywork under the hexagonal light ceiling at Station One Autos",
    href: "/services/auto-body-shop-dubai/",
    cta: "Auto body shop",
  },
  {
    brand: "Range Rover",
    model: "Paint job",
    text: "Paint, wraps and paint protection film for Range Rover and Land Rover, alongside mechanical and electrical repair.",
    src: "/media/paint-job-range-rover-station-one-autos-dubai.webp",
    alt: "Red Range Rover after a paint job at Station One Autos, Dubai",
    href: "/brands/range-rover-service-dubai/",
  },
  {
    brand: "BMW",
    model: "X5 · 2019",
    text: "BMW servicing, coding and repair, from the X5 to the M cars, with fault codes read before parts are changed.",
    src: "/media/bmw-x5-2019-station-one-autos-2.webp",
    alt: "White 2019 BMW X5 on a lift at Station One Autos, Al Quoz",
    href: "/brands/bmw-car-service-dubai/",
  },
];

const N = cars.length;
const STEP = 360 / N;
const AUTO_S = 2.1; // seconds per car

/** Shortest signed difference between two angles, in -180..180. */
const wrap = (a: number) => ((((a + 180) % 360) + 360) % 360) - 180;

/**
 * A ring of real car photos in 3D space. It turns on its own, can be dragged or clicked,
 * and the copy beside it follows the car at the front.
 */
export default function CarRing() {
  const stage = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const cards = useRef<(HTMLButtonElement | null)[]>([]);
  const angle = useRef(0); // current ring rotation (deg)
  const target = useRef(0); // rotation we are easing towards
  const drag = useRef<{ x: number; start: number; moved: boolean } | null>(null);
  const paused = useRef(false);
  const resumeAt = useRef(0);
  const sectionRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);

  const goTo = useCallback((i: number) => {
    // turn the short way round to card i
    const want = -i * STEP;
    target.current = angle.current + wrap(want - angle.current);
    resumeAt.current = performance.now() + 2500;
  }, []);
  const step = useCallback((d: number) => {
    target.current = Math.round(target.current / STEP) * STEP - d * STEP;
    resumeAt.current = performance.now() + 2500;
  }, []);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let visible = true;
    let last = -1;
    let prev = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - prev) / 1000);
      prev = now;
      const idle = !paused.current && !drag.current && now > resumeAt.current && document.visibilityState === "visible";
      // continuous, smooth auto-rotation: one car every AUTO_S seconds
      if (idle && !reduced) target.current -= (STEP / AUTO_S) * dt;
      const a = angle.current;
      const t = target.current;
      angle.current = reduced || drag.current ? t : a + (t - a) * Math.min(1, dt * 7);
      if (ring.current) ring.current.style.transform = `translateZ(calc(var(--r) * -1)) rotateY(${angle.current}deg)`;
      cards.current.forEach((c, i) => {
        if (!c) return;
        const rel = Math.abs(wrap(i * STEP + angle.current)); // 0 = front, 180 = back
        const k = 1 - rel / 180;
        c.style.filter = `brightness(${0.25 + 0.75 * k ** 1.6}) saturate(${0.4 + 0.6 * k})`;
        c.style.opacity = String(0.35 + 0.65 * k);
      });
      const front = ((Math.round(-angle.current / STEP) % N) + N) % N;
      if (front !== last) {
        last = front;
        setActive(front);
      }
      raf = visible ? requestAnimationFrame(tick) : 0;
    };
    raf = requestAnimationFrame(tick);

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !raf) {
        prev = performance.now();
        raf = requestAnimationFrame(tick);
      }
    });
    if (stage.current) io.observe(stage.current);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, []);

  // Touch: native listeners on the whole section, so a sideways swipe anywhere on it turns the ring
  // (following the finger 1:1) and a vertical swipe still scrolls the page.
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    let sx = 0, sy = 0, start = 0, axis: "x" | "y" | null = null, t0 = 0;
    const ts = (e: TouchEvent) => {
      const t = e.touches[0];
      sx = t.clientX; sy = t.clientY; start = angle.current; axis = null; t0 = performance.now();
    };
    const tm = (e: TouchEvent) => {
      const t = e.touches[0];
      const dx = t.clientX - sx, dy = t.clientY - sy;
      if (!axis && Math.max(Math.abs(dx), Math.abs(dy)) > 4) axis = Math.abs(dx) >= Math.abs(dy) ? "x" : "y";
      if (axis !== "x") return;
      if (e.cancelable) e.preventDefault();
      drag.current = { x: sx, start, moved: true };
      target.current = start + dx * 0.4;
    };
    const te = (e: TouchEvent) => {
      if (axis === "x") {
        const dx = (e.changedTouches[0]?.clientX ?? sx) - sx;
        const fast = Math.abs(dx) / Math.max(1, performance.now() - t0) > 0.3;
        const from = Math.round(start / STEP) * STEP;
        let snap = Math.round(target.current / STEP) * STEP;
        // a short flick still moves one car
        if (snap === from && (Math.abs(dx) > 25 || fast)) snap = from + Math.sign(dx) * STEP;
        target.current = snap;
        resumeAt.current = performance.now() + 2500;
      }
      axis = null;
      window.setTimeout(() => (drag.current = null), 0);
    };
    el.addEventListener("touchstart", ts, { passive: true });
    el.addEventListener("touchmove", tm, { passive: false });
    el.addEventListener("touchend", te);
    el.addEventListener("touchcancel", te);
    return () => {
      el.removeEventListener("touchstart", ts);
      el.removeEventListener("touchmove", tm);
      el.removeEventListener("touchend", te);
      el.removeEventListener("touchcancel", te);
    };
  }, []);

  const onDown = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    drag.current = { x: e.clientX, start: target.current, moved: false };
  };
  const onMove = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    const d = drag.current;
    if (!d) return;
    const dx = e.clientX - d.x;
    if (Math.abs(dx) > 6) {
      d.moved = true;
      if (!stage.current?.hasPointerCapture(e.pointerId)) stage.current?.setPointerCapture(e.pointerId);
    }
    target.current = d.start + dx * 0.25;
  };
  const onUp = () => {
    const d = drag.current;
    drag.current = null;
    if (d?.moved) {
      target.current = Math.round(target.current / STEP) * STEP;
      resumeAt.current = performance.now() + 2500;
    }
  };

  const car = cars[active];

  return (
    <section ref={sectionRef} aria-labelledby="ring-title" className="relative touch-pan-y overflow-hidden border-t border-line py-20 md:py-28">
      <div aria-hidden className="hud-grid pointer-events-none absolute inset-0 opacity-30" />
      <div aria-hidden className="pointer-events-none absolute left-1/2 top-1/2 h-[70vmin] w-[70vmin] -translate-x-1/2 -translate-y-1/2 rounded-full bg-champagne/10 blur-[120px]" />

      <div className="relative mx-auto grid max-w-[1600px] items-center gap-10 px-5 md:px-10 lg:grid-cols-12">
        {/* copy that follows the front car */}
        <div className="order-2 lg:order-1 lg:col-span-4">
          <p className="eyebrow eyebrow-gold">In our bays · real customer cars</p>
          <h2 id="ring-title" className="sr-only">Cars we have serviced at Station One Autos</h2>
          <div aria-live="polite" className="mt-6 min-h-[15rem] md:min-h-[17rem]">
            <div key={active} className="ring-copy">
              <p className="mono text-xs tracking-[0.2em] text-mist">
                <span className="text-champagne">{String(active + 1).padStart(2, "0")}</span> / {String(N).padStart(2, "0")}
              </p>
              <p className="display display-m mt-3">{car.brand}</p>
              <p className="serif-accent mt-1 text-2xl md:text-4xl">{car.model}</p>
              <p className="body-copy mt-5 max-w-md">{car.text}</p>
              <Link href={car.href} className="link-line mt-6 inline-flex items-center gap-2 text-sm uppercase tracking-[0.18em]">
                {car.cta ?? `${car.brand} service`} <Arrow />
              </Link>
            </div>
          </div>
          <div className="mt-8 flex items-center gap-3">
            <button type="button" onClick={() => step(-1)} aria-label="Previous car" className="flex h-12 w-12 items-center justify-center rounded-full border border-line transition-colors hover:border-champagne hover:text-champagne">
              <Arrow className="h-4 w-4 rotate-180" />
            </button>
            <button type="button" onClick={() => step(1)} aria-label="Next car" className="flex h-12 w-12 items-center justify-center rounded-full border border-line transition-colors hover:border-champagne hover:text-champagne">
              <Arrow className="h-4 w-4" />
            </button>
            <p className="mono ml-3 text-[0.65rem] uppercase tracking-[0.2em] text-mist">Drag the ring</p>
          </div>
        </div>

        {/* the 3D ring */}
        <div
          ref={stage}
          className="ring-stage order-1 lg:order-2 lg:col-span-8"
          onPointerDown={onDown}
          onPointerMove={onMove}
          onPointerUp={(e) => e.pointerType === "mouse" && onUp()}
          onPointerCancel={(e) => e.pointerType === "mouse" && onUp()}
          onPointerEnter={(e) => {
            if (e.pointerType === "mouse") paused.current = true;
          }}
          onPointerLeave={(e) => {
            if (e.pointerType !== "mouse") return;
            paused.current = false;
            onUp();
          }}
        >
          <div className="ring-tilt">
            <div aria-hidden className="ring-floor">
              <span />
              <span />
            </div>
            <div ref={ring} className="ring">
              {cars.map((c, i) => (
                <button
                  key={c.src}
                  ref={(n) => {
                    cards.current[i] = n;
                  }}
                  type="button"
                  tabIndex={-1}
                  aria-hidden
                  onClick={() => {
                    if (!drag.current?.moved) goTo(i);
                  }}
                  className={`ring-card ${i === active ? "is-front" : ""}`}
                  style={{ transform: `rotateY(${i * STEP}deg) translateZ(var(--r))` }}
                >
                  <Image src={c.src} alt={c.alt} fill sizes="(min-width:1024px) 260px, 170px" className="pointer-events-none object-cover" draggable={false} />
                  <span className="ring-label mono">
                    {c.brand} · {c.model}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
