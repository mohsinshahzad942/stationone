"use client";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { whatsappLink, business } from "@/lib/site";
import { Arrow, WhatsApp } from "../Icons";
import type { Finish } from "./HeroScene";
import { canUseWebGL } from "@/lib/webgl";

const HeroScene = dynamic(() => import("./HeroScene"), { ssr: false });

const chapters = [
  { k: "01", title: "Diagnosed before it's repaired", text: "Fault codes, live data and a hands-on inspection, then a clear quote before any work begins." },
  { k: "02", title: "Engineered for Dubai conditions", text: "Cooling, AC, batteries and tyres checked with 45°C summers and stop-start traffic in mind." },
  { k: "03", title: "From supercars to daily drivers", text: "Rolls-Royce, Ferrari, McLaren, Mercedes-AMG, Range Rover and more than 45 other makes." },
];

const finishes: { id: Finish; label: string; swatch: string }[] = [
  { id: "white", label: "Pearl white", swatch: "#f1f0ec" },
  { id: "obsidian", label: "Obsidian", swatch: "#16181c" },
  { id: "silver", label: "Liquid silver", swatch: "#b3b8bf" },
];


export default function Hero() {
  const section = useRef<HTMLElement>(null);
  const progress = useRef(0);
  const pointer = useRef({ x: 0, y: 0 });
  const [mode, setMode] = useState<"poster" | "full" | "lite">("poster");
  const [ready, setReady] = useState(false);
  const [active, setActive] = useState(true);
  const [chapter, setChapter] = useState(-1);
  const [finish, setFinish] = useState<Finish>("white");

  // Decide whether to load 3D, after the page has painted (keeps LCP on the headline).
  useEffect(() => {
    const nav = navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string }; deviceMemory?: number };
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const saveData = nav.connection?.saveData || /2g/.test(nav.connection?.effectiveType || "");
    if (saveData || !canUseWebGL()) return;
    const small = window.matchMedia("(max-width: 767px), (pointer: coarse)").matches;
    const weak = (nav.deviceMemory && nav.deviceMemory < 4) || (navigator.hardwareConcurrency || 8) < 4;
    const start = () => setMode(small || weak || reduced ? "lite" : "full");
    const w = window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number };
    if (w.requestIdleCallback) w.requestIdleCallback(start, { timeout: 1800 });
    else setTimeout(start, 900);
  }, []);

  // Scroll progress through the pinned hero, and pause rendering when off-screen.
  useEffect(() => {
    const el = section.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect();
        const total = r.height - window.innerHeight;
        const p = total > 0 ? Math.min(1, Math.max(0, -r.top / total)) : 0;
        progress.current = reduced ? 0 : p;
        el.style.setProperty("--p", p.toFixed(4));
        setChapter(p < 0.12 ? -1 : p < 0.45 ? 0 : p < 0.78 ? 1 : 2);
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    const io = new IntersectionObserver(([e]) => setActive(e.isIntersecting), { threshold: 0 });
    io.observe(el);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);

  const drag = useRef(0);
  const dragging = useRef<number | null>(null);
  const onMove = useCallback((e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
    pointer.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
    if (dragging.current !== null) {
      drag.current += ((e.clientX - dragging.current) / window.innerWidth) * Math.PI * 1.6;
      dragging.current = e.clientX;
    }
  }, []);
  // Drag the car round with the mouse (touch keeps scrolling the page).
  const onDown = useCallback((e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || (e.target as HTMLElement).closest("a,button")) return;
    dragging.current = e.clientX;
  }, []);
  const onUp = useCallback(() => {
    dragging.current = null;
  }, []);

  return (
    <section
      ref={section}
      aria-labelledby="hero-title"
      className="relative h-[230svh] md:h-[300vh]"
      onPointerMove={onMove}
      onPointerDown={onDown}
      onPointerUp={onUp}
      onPointerLeave={onUp}
    >
      <div className={`sticky top-0 h-[100svh] w-full overflow-hidden ${ready ? "cursor-grab active:cursor-grabbing" : ""}`}>
        {/* Poster: real render of the 3D scene; shown until WebGL is ready and when 3D is unavailable */}
        <Image
          src="/media/hero/hero-poster.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          className={`object-cover object-[60%_50%] transition-opacity duration-1000 ${ready ? "opacity-0" : "opacity-100"}`}
        />
        {mode !== "poster" && (
          <div className={`absolute inset-0 transition-opacity duration-[1400ms] ${ready ? "opacity-100" : "opacity-0"}`}>
            <HeroScene progress={progress} pointer={pointer} finish={finish} lite={mode === "lite"} onReady={() => setReady(true)} active={active} drag={drag} />
          </div>
        )}
        <div aria-hidden className="pointer-events-none absolute inset-0 hud-grid opacity-60" />
        <div aria-hidden className="pointer-events-none absolute inset-0 vignette" />
        <div aria-hidden className="pointer-events-none absolute inset-y-0 left-0 hidden w-3/5 bg-gradient-to-r from-ink/75 via-ink/30 to-transparent md:block" />
        <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-ink to-transparent" />

        {/* Headline */}
        <div
          className="relative z-10 mx-auto flex h-full max-w-[1600px] flex-col justify-between px-5 pb-24 pt-28 md:px-10 md:pb-28 md:pt-36"
          style={{ opacity: "calc(1 - var(--p, 0) * 3.2)", transform: "translateY(calc(var(--p, 0) * -120px))" }}
        >
          <div>
            <p className="eyebrow eyebrow-gold fade-up">Al Quoz Industrial Area 1 · Dubai</p>
            <h1 id="hero-title" className="display display-xl mt-5 max-w-[13ch]">
              <span className="line-mask"><span>Luxury car</span></span>
              <span className="line-mask"><span>repair, done</span></span>
              <span className="line-mask"><span className="serif-accent text-champagne">properly.</span></span>
            </h1>
          </div>
          <div className="grid gap-8 md:grid-cols-12 md:items-end">
            <p className="lede fade-up max-w-md md:col-span-5">
              Independent workshop for luxury and performance cars in Al Quoz, Dubai. Diagnosis first, clear quote, then the repair.
            </p>
            <div className="fade-up flex flex-wrap gap-3 md:col-span-7 md:justify-end">
              <Link href="/contact/#book" className="btn btn-primary">Book Your Appointment <Arrow /></Link>
              <a href={whatsappLink()} target="_blank" rel="noopener" className="btn btn-ghost"><WhatsApp className="h-[18px] w-[18px]" /> WhatsApp Our Experts</a>
            </div>
          </div>
        </div>

        {/* HUD readout */}
        {ready && (
          <div aria-hidden className="pointer-events-none absolute right-10 top-28 z-10 hidden w-64 md:block">
            <div className="hud-corners border border-line bg-ink/40 p-4 backdrop-blur-sm">
              <p className="mono flex items-center justify-between text-[0.65rem] uppercase tracking-[0.2em] text-champagne">
                <span>Live 3D · scan</span>
                <span className="blink h-1.5 w-1.5 rounded-full bg-champagne" />
              </p>
              <div className="glow-line mt-3" />
              <ul className="mono mt-3 grid gap-1.5 text-[0.68rem] uppercase tracking-[0.14em] text-silver">
                <li className="flex justify-between"><span>Diagnostics</span><span className="text-mist">OBD · live data</span></li>
                <li className="flex justify-between"><span>Mechanical</span><span className="text-mist">engine · gearbox</span></li>
                <li className="flex justify-between"><span>Electrical</span><span className="text-mist">ECU · coding</span></li>
                <li className="flex justify-between"><span>Surface</span><span className="text-mist">PPF · wrap</span></li>
              </ul>
              <p className="mono mt-3 text-[0.62rem] uppercase tracking-[0.18em] text-mist">Drag to rotate · scroll to orbit</p>
            </div>
          </div>
        )}

        {/* Scroll chapters */}
        <div className="pointer-events-none absolute inset-x-0 bottom-24 z-10 mx-auto max-w-[1600px] px-5 md:bottom-16 md:px-10">
          {chapters.map((c, i) => (
            <div
              key={c.k}
              className={`absolute bottom-0 left-5 right-5 max-w-md transition-all duration-700 md:left-10 ${chapter === i ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
              aria-hidden={chapter !== i}
            >
              <p className="eyebrow eyebrow-gold tabular">{c.k} / 03</p>
              <p className="display display-s mt-3">{c.title}</p>
              <p className="mt-3 text-silver/90 leading-relaxed">{c.text}</p>
            </div>
          ))}
        </div>

        {/* Finish selector: a small interactive touch, only when the 3D car is live */}
        {ready && (
          <div className="absolute right-5 top-1/2 z-20 hidden -translate-y-1/2 md:right-10 md:block">
            <p className="mb-3 flex items-center justify-center gap-1.5 text-[0.6rem] uppercase tracking-[0.22em] text-champagne">
              <span aria-hidden className="h-1.5 w-1.5 animate-pulse rounded-full bg-champagne" /> 3D
            </p>
            <fieldset className="glass rounded-full p-1.5">
              <legend className="sr-only">Paint finish of the 3D car</legend>
              <div className="flex flex-col gap-1.5">
                {finishes.map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setFinish(f.id)}
                    aria-pressed={finish === f.id}
                    title={f.label}
                    className={`grid h-9 w-9 place-items-center rounded-full border transition ${finish === f.id ? "border-champagne" : "border-transparent hover:border-line"}`}
                  >
                    <span className="h-5 w-5 rounded-full" style={{ background: `radial-gradient(circle at 30% 30%, #fff8, ${f.swatch} 55%)` }} />
                    <span className="sr-only">{f.label}</span>
                  </button>
                ))}
              </div>
            </fieldset>
          </div>
        )}

        {/* scroll cue */}
        <div aria-hidden className="absolute bottom-24 right-5 z-10 hidden items-center gap-3 text-[0.68rem] uppercase tracking-[0.3em] text-mist md:bottom-8 md:right-auto md:left-1/2 md:-translate-x-1/2 md:flex">
          <span className="block h-px w-12 bg-mist/60" style={{ transform: "scaleX(calc(0.2 + var(--p, 0)))", transformOrigin: "left" }} />
          {ready ? "Scroll to orbit the car" : "Scroll"}
        </div>
      </div>
    </section>
  );
}
