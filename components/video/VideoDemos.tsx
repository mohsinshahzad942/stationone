"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { asset } from "@/lib/asset";
import VideoShort from "@/components/VideoShort";

const SRC = asset("/media/video/workshop-reel.mp4");
const SCRUB = asset("/media/video/workshop-reel-scrub.mp4");
const POSTER = asset("/media/video/workshop-reel-poster.jpg");

function Label({ n, name, best, note }: { n: number; name: string; best: string; note: string }) {
  return (
    <div className="max-w-xl">
      <p className="eyebrow eyebrow-gold">Option {n}</p>
      <h2 className="display mt-4 text-3xl md:text-4xl">{name}</h2>
      <p className="mt-4 text-silver"><span className="text-bone">Best for:</span> {best}</p>
      <p className="mt-2 text-sm text-mist">{note}</p>
    </div>
  );
}

const reduced = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** 2. Silent looping background */
function BackgroundLoop() {
  const v = useRef<HTMLVideoElement>(null);
  useEffect(() => { if (reduced()) v.current?.pause(); }, []);
  return (
    <div className="relative h-[70vh] min-h-[420px] overflow-hidden rounded-sm border border-line">
      <video ref={v} className="absolute inset-0 h-full w-full object-cover" src={SRC} poster={POSTER} autoPlay muted loop playsInline preload="metadata" aria-hidden />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-ink/10" />
      <div className="absolute inset-x-0 bottom-0 p-8 md:p-14">
        <p className="display text-4xl md:text-6xl">Luxury car repair, <span className="serif-accent">done properly.</span></p>
        <Link href="/contact/" className="btn btn-primary mt-8">Book your appointment</Link>
      </div>
    </div>
  );
}

/** 3. Plays when scrolled into view, pauses when out */
function PlayInView() {
  const v = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const el = v.current; if (!el || reduced()) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) el.play().catch(() => {}); else el.pause(); }, { threshold: 0.6 });
    io.observe(el); return () => io.disconnect();
  }, []);
  return <video ref={v} className="aspect-video w-full rounded-sm border border-line bg-graphite object-cover" src={SRC} poster={POSTER} muted loop playsInline controls preload="metadata" />;
}

/** 4. Hover (desktop) or tap (phone) to preview */
function HoverCards() {
  const cards = [
    { t: "Bodywork & PPF", s: 0 },
    { t: "Engine & gearbox", s: 5 },
    { t: "Servicing", s: 10 },
  ];
  return (
    <div className="grid gap-5 md:grid-cols-3">
      {cards.map((c) => <HoverCard key={c.t} title={c.t} start={c.s} />)}
    </div>
  );
}
function HoverCard({ title, start }: { title: string; start: number }) {
  const v = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const play = () => { const el = v.current; if (!el) return; if (el.currentTime < start || el.currentTime > start + 4.5) el.currentTime = start; el.play().catch(() => {}); setPlaying(true); };
  const stop = () => { v.current?.pause(); setPlaying(false); };
  return (
    <button type="button" onMouseEnter={play} onMouseLeave={stop} onFocus={play} onBlur={stop} onClick={() => (playing ? stop() : play())}
      className="group relative aspect-[4/5] overflow-hidden rounded-sm border border-line text-left">
      <video ref={v} className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105" src={`${SRC}#t=${start + 0.5}`} muted loop playsInline preload="metadata" aria-hidden />
      <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-transparent" />
      <span className="absolute inset-x-0 bottom-0 p-6">
        <span className="block text-xl text-bone">{title}</span>
        <span className="mt-1 block text-xs uppercase tracking-[0.2em] text-mist">{playing ? "Playing" : "Hover or tap to preview"}</span>
      </span>
    </button>
  );
}

/** 5. Lightbox with sound */
function Lightbox() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return;
    const k = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", k); document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", k); document.body.style.overflow = ""; };
  }, [open]);
  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className="group relative block aspect-video w-full overflow-hidden rounded-sm border border-line" aria-label="Play the workshop video">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={POSTER} alt="" className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105" />
        <span className="absolute inset-0 bg-ink/40" />
        <span className="absolute left-1/2 top-1/2 grid h-24 w-24 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-white/30 bg-white/10 backdrop-blur-md transition group-hover:scale-110">
          <svg viewBox="0 0 24 24" className="ml-1 h-9 w-9 fill-white"><path d="M8 5v14l11-7z" /></svg>
        </span>
      </button>
      {open && (
        <div role="dialog" aria-modal="true" aria-label="Workshop video" className="fixed inset-0 z-[100] grid place-items-center bg-ink/90 p-4 backdrop-blur-md" onClick={() => setOpen(false)}>
          <div className="relative w-full max-w-5xl" onClick={(e) => e.stopPropagation()}>
            <video className="aspect-video w-full rounded-sm bg-black" src={SRC} poster={POSTER} autoPlay controls playsInline />
            <button type="button" onClick={() => setOpen(false)} className="btn btn-ghost absolute -top-14 right-0 !min-h-[2.6rem]">Close</button>
          </div>
        </div>
      )}
    </>
  );
}

/** 6. Scroll-scrubbed: the page scroll drives the video */
function ScrollScrub() {
  const wrap = useRef<HTMLDivElement>(null);
  const v = useRef<HTMLVideoElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let raf = 0;
    const tick = () => {
      raf = 0;
      const w = wrap.current, el = v.current; if (!w || !el || !el.duration) return;
      const r = w.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, -r.top / (r.height - window.innerHeight)));
      el.currentTime = p * (el.duration - 0.05);
      if (bar.current) bar.current.style.transform = `scaleX(${p})`;
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(tick); };
    window.addEventListener("scroll", on, { passive: true });
    v.current?.addEventListener("loadedmetadata", on);
    return () => { window.removeEventListener("scroll", on); cancelAnimationFrame(raf); };
  }, []);
  return (
    <div ref={wrap} className="relative h-[260vh]">
      <div className="sticky top-0 flex h-screen items-center">
        <div className="relative w-full overflow-hidden rounded-sm border border-line">
          <video ref={v} className="aspect-video w-full object-cover" src={SCRUB} poster={POSTER} muted playsInline preload="auto" aria-hidden />
          <div className="absolute inset-x-0 bottom-0 h-1 bg-white/10"><div ref={bar} className="h-full origin-left bg-champagne" style={{ transform: "scaleX(0)" }} /></div>
          <p className="absolute left-6 top-6 text-xs uppercase tracking-[0.2em] text-silver">Scroll to play</p>
        </div>
      </div>
    </div>
  );
}

/** 7. Docks to a corner mini player when you scroll past while it plays */
function StickyMini() {
  const box = useRef<HTMLDivElement>(null);
  const v = useRef<HTMLVideoElement>(null);
  const [docked, setDocked] = useState(false);
  const [closed, setClosed] = useState(false);
  useEffect(() => {
    const el = box.current; if (!el) return;
    const io = new IntersectionObserver(([e]) => setDocked(!e.isIntersecting && !!v.current && !v.current.paused), { threshold: 0.2 });
    io.observe(el); return () => io.disconnect();
  }, []);
  const mini = docked && !closed;
  return (
    <div ref={box} className="relative aspect-video w-full rounded-sm border border-line bg-graphite">
      <div className={mini ? "fixed bottom-24 right-4 z-[90] w-[300px] overflow-hidden rounded-md border border-line shadow-2xl md:bottom-6 md:w-[380px]" : "absolute inset-0 overflow-hidden rounded-sm"}>
        <video ref={v} className="h-full w-full bg-black object-cover" src={SRC} poster={POSTER} controls playsInline preload="metadata" onPlay={() => setClosed(false)} />
        {mini && <button type="button" aria-label="Close mini player" onClick={() => { v.current?.pause(); setClosed(true); }} className="absolute right-2 top-2 grid h-8 w-8 place-items-center rounded-full bg-ink/80 text-bone">✕</button>}
      </div>
    </div>
  );
}

export default function VideoDemos({ youtubeId }: { youtubeId: string }) {
  return (
    <div className="space-y-28 md:space-y-40">
      <section className="grid items-center gap-10 md:grid-cols-2">
        <Label n={1} name="Click-to-play YouTube" best="your YouTube Shorts; what the homepage uses now." note="Nothing loads from YouTube until a visitor taps play. Shows YouTube's player and branding. Sound on." />
        <VideoShort id={youtubeId} title="Station One Autos on YouTube" />
      </section>

      <section className="space-y-8">
        <Label n={2} name="Silent looping background" best="the hero or a section backdrop. Most premium feel." note="Starts on its own, muted, loops forever, no controls. Needs an MP4 file (not YouTube). Adds 1–3 MB to the page." />
        <BackgroundLoop />
      </section>

      <section className="space-y-8">
        <Label n={3} name="Plays when scrolled into view" best="a feature video mid-page." note="Muted autoplay only while on screen, pauses when you scroll away. Visitors can unmute with the controls." />
        <PlayInView />
      </section>

      <section className="space-y-8">
        <Label n={4} name="Hover or tap to preview" best="service or car cards; each card can show a different clip." note="Video plays only while the mouse is over the card (tap on phones). Static image the rest of the time." />
        <HoverCards />
      </section>

      <section className="grid items-center gap-10 md:grid-cols-2">
        <Label n={5} name="Full-screen lightbox with sound" best="a longer workshop or customer video." note="A thumbnail with a play button opens the video over the page, with sound and controls. Esc or Close to exit." />
        <Lightbox />
      </section>

      <section>
        <Label n={6} name="Scroll-controlled video" best="a cinematic storytelling moment, like a car reveal." note="Scrolling the page moves the video forward and back. Very striking, but the file is larger (about 5 MB) and needs a specially encoded MP4." />
        <ScrollScrub />
      </section>

      <section className="space-y-8">
        <Label n={7} name="Sticky mini player" best="a video people may want to keep watching while they read." note="Press play, then scroll down: the video shrinks into the corner and keeps playing until closed." />
        <StickyMini />
        <div className="h-[60vh] rounded-sm border border-dashed border-line p-8 text-mist">Scroll past the player while it plays to see it dock.</div>
      </section>
    </div>
  );
}
