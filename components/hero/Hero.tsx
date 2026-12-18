"use client";
import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef } from "react";
import { whatsappLink } from "@/lib/site";
import { Arrow, WhatsApp } from "../Icons";

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);
/** Maps the timeline t (0..1) to a 0..1 phase that runs between a and b. */
const phase = (t: number, a: number, b: number) => clamp((t - a) / (b - a));

const DURATION = 2600; // ms for the whole opening (and the reverse)

/**
 * Garage hero. One scroll (wheel, swipe or arrow key) plays the opening: the roller shutter with the
 * Station One Autos logo rolls up, the bay lights flicker on and a real customer's Rolls-Royce Cullinan
 * rolls forward and stops. Scrolling back up at the top of the page plays it in reverse.
 * With reduced motion it is shown open.
 */
export default function Hero() {
  const shutter = useRef<HTMLDivElement>(null);
  const scene = useRef<HTMLDivElement>(null);
  const car = useRef<HTMLDivElement>(null);
  const glow = useRef<HTMLDivElement>(null);
  const copy = useRef<HTMLDivElement>(null);
  const cue = useRef<HTMLButtonElement>(null);
  const ctas = useRef<HTMLDivElement>(null);
  const t = useRef(0);
  const target = useRef(0);
  const raf = useRef(0);

  const render = useCallback(() => {
    const v = t.current;
    const door = ease(phase(v, 0, 0.38));
    const lit = phase(v, 0.3, 0.5);
    const flick = lit > 0 && lit < 0.7 ? (Math.sin(lit * 60) > 0.1 ? 1 : 0.3) : 1;
    const light = 0.12 + 0.88 * lit * flick;
    const drive = easeOut(phase(v, 0.42, 0.92));
    const text = ease(phase(v, 0.78, 1));

    if (shutter.current) shutter.current.style.transform = `translate3d(0, ${-door * 101}%, 0)`;
    if (scene.current) scene.current.style.filter = `brightness(${light}) saturate(${0.45 + 0.55 * lit})`;
    if (car.current) {
      // from the back wall to its parking spot, decelerating to a stop
      const s = 0.46 + 0.54 * drive;
      car.current.style.transform = `translate(${17 * (1 - drive)}%, ${-50 * (1 - drive)}%) scale(${s})`;
      const moving = drive > 0.02 && drive < 0.98;
      car.current.style.filter = moving ? `blur(${(1 - drive) * 1.2}px)` : "none";
    }
    if (glow.current) glow.current.style.opacity = String(lit * flick);
    if (copy.current) {
      copy.current.style.opacity = String(text);
      copy.current.style.transform = `translate3d(0, ${(1 - text) * 24}px, 0)`;
    }
    if (ctas.current) {
      ctas.current.style.opacity = String(text);
      ctas.current.style.pointerEvents = text > 0.5 ? "auto" : "none";
    }
    if (cue.current) {
      cue.current.style.opacity = String(1 - phase(v, 0, 0.15));
      cue.current.style.pointerEvents = v < 0.05 ? "auto" : "none";
    }
  }, []);

  const play = useCallback(
    (to: 0 | 1) => {
      if (target.current === to && raf.current) return;
      target.current = to;
      cancelAnimationFrame(raf.current);
      let prev = performance.now();
      const step = (now: number) => {
        const dt = (now - prev) / DURATION;
        prev = now;
        t.current = to ? Math.min(1, t.current + dt) : Math.max(0, t.current - dt);
        render();
        raf.current = t.current !== to ? requestAnimationFrame(step) : 0;
      };
      raf.current = requestAnimationFrame(step);
    },
    [render],
  );

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || window.scrollY > 40) {
      t.current = target.current = 1;
    }
    render();
    if (reduced) return;

    const atTop = () => window.scrollY <= 2;
    const busy = () => raf.current !== 0;
    const forward = (e: Event) => {
      // closed or still opening: the gesture opens the garage instead of scrolling the page
      if ((target.current === 0 || busy()) && atTop()) {
        e.preventDefault();
        play(1);
      }
    };
    const backward = (e: Event) => {
      if (atTop() && (target.current === 1 || busy())) {
        e.preventDefault();
        play(0);
      }
    };

    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaY) < 2) return;
      if (e.deltaY > 0) forward(e);
      else backward(e);
    };
    let ty = 0;
    const onTouchStart = (e: TouchEvent) => {
      ty = e.touches[0].clientY;
    };
    const onTouchMove = (e: TouchEvent) => {
      const dy = e.touches[0].clientY - ty;
      if (Math.abs(dy) < 8) return;
      if (dy < 0) forward(e); // finger up = scroll down
      else backward(e);
    };
    const onKey = (e: KeyboardEvent) => {
      if (["ArrowDown", "PageDown", " "].includes(e.key)) forward(e);
      if (["ArrowUp", "PageUp", "Home"].includes(e.key)) backward(e);
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: false });
    window.addEventListener("keydown", onKey);
    return () => {
      cancelAnimationFrame(raf.current);
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("keydown", onKey);
    };
  }, [play, render]);

  return (
    <section aria-labelledby="hero-title" className="garage relative h-[100svh] min-h-[600px] overflow-hidden bg-ink">
      {/* wall, downlight and floor */}
      <div aria-hidden className="garage-wall absolute inset-0" />
      <div aria-hidden className="garage-floor absolute inset-x-0 bottom-0" />

      {/* the bay */}
      <div className="garage-frame absolute">
        <div className="garage-opening absolute inset-0 overflow-hidden">
          <div ref={scene} className="absolute inset-0" style={{ filter: "brightness(.12) saturate(.45)" }}>
            <div className="garage-plate">
              <Image src="/media/hero/garage-bay-empty.webp" alt="" fill priority sizes="(min-width:768px) 80vw, 180vw" className="object-cover" />
              <div ref={car} className="garage-car" style={{ transform: "translate(17%, -50%) scale(.46)" }}>
                <span aria-hidden className="garage-car-shadow" />
                <Image
                  src="/media/hero/rolls-royce-cullinan-cutout.webp"
                  alt="Rolls-Royce Cullinan, a real customer car, in the Station One Autos bay under the hexagonal light ceiling"
                  fill
                  priority
                  sizes="(min-width:768px) 30vw, 70vw"
                  className="object-contain"
                />
              </div>
            </div>
          </div>
          <div ref={glow} aria-hidden className="garage-glow pointer-events-none absolute inset-0" style={{ opacity: 0 }} />
          <div aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-b from-ink/60 via-transparent to-ink/30" />

          {/* headline, revealed when the car stops */}
          <div ref={copy} className="absolute inset-x-0 top-[8%] px-5 text-center md:top-[6%]" style={{ opacity: 0 }}>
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
      <button ref={cue} type="button" onClick={() => play(1)} className="absolute inset-x-0 bottom-[calc(64px+3%)] z-10 mx-auto w-fit text-center md:bottom-[3%]">
        <span className="mono block text-[0.68rem] uppercase tracking-[0.3em] text-silver">Scroll to open</span>
        <svg viewBox="0 0 24 24" aria-hidden className="garage-bounce mx-auto mt-2 h-4 w-4 fill-none stroke-silver" strokeWidth="1.5"><path d="M6 9l6 6 6-6" /></svg>
      </button>
      <div ref={ctas} className="absolute inset-x-0 bottom-[calc(64px+2.5%)] z-10 flex flex-wrap justify-center gap-3 px-5 md:bottom-[2%]" style={{ opacity: 0 }}>
        <Link href="/contact/#book" className="btn btn-primary">Book Your Appointment <Arrow /></Link>
        <a href={whatsappLink()} target="_blank" rel="noopener" className="btn btn-ghost hidden bg-ink/40 backdrop-blur sm:inline-flex"><WhatsApp className="h-[18px] w-[18px]" /> WhatsApp Our Experts</a>
      </div>
    </section>
  );
}
