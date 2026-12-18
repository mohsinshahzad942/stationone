"use client";
import { useEffect, useRef } from "react";

const TEXT =
  "We believe a luxury car deserves a diagnosis before a single part is changed. Every car that comes through our Al Quoz workshop gets a clear quote, the right tools and the same care, whatever badge it wears.";

/** Statement whose words fill from grey to white, in reading order, as it scrolls through the viewport. */
export default function Manifesto() {
  const box = useRef<HTMLParagraphElement>(null);
  const words = TEXT.split(" ");

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const spans = Array.from(el.querySelectorAll<HTMLSpanElement>("span[data-w]"));
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      spans.forEach((s) => (s.style.opacity = "1"));
      return;
    }
    let raf = 0;
    const render = () => {
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // 0 when the block's top reaches 85% of the viewport, 1 when its bottom reaches 45%
      const p = Math.min(1, Math.max(0, (vh * 0.85 - r.top) / (r.height + vh * 0.4)));
      const lit = p * (spans.length + 3);
      spans.forEach((s, i) => {
        const t = Math.min(1, Math.max(0, (lit - i) / 3)); // 3-word soft edge
        s.style.opacity = String(0.28 + 0.72 * t);
      });
    };
    const on = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(render);
    };
    render();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
    };
  }, []);

  return (
    <section id="manifesto" aria-label="What we believe" className="bg-ink px-5 pb-28 pt-24 md:px-10 md:pb-40 md:pt-32">
      <p ref={box} className="ab-manifesto mx-auto max-w-[56rem] text-center">
        {words.map((w, i) => (
          <span key={i} data-w style={{ opacity: 0.28 }}>
            {w}{" "}
          </span>
        ))}
      </p>
      <p className="mx-auto mt-16 max-w-xl text-center text-lg leading-relaxed text-silver md:mt-24 md:text-2xl">
        Diagnostics, mechanical and electrical repair, bodywork and protection, from inspection to handover. <span className="text-mist">Built for cars that matter to you.</span>
      </p>
    </section>
  );
}
