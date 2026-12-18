"use client";
import Image from "next/image";
import { useEffect, useRef } from "react";

/** A wide photograph that opens from a letterbox to full bleed as it scrolls through the viewport (GSAP ScrollTrigger). */
export default function CinematicImage({ src, alt, caption }: { src: string; alt: string; caption?: string }) {
  const wrap = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let ctx: { revert: () => void } | undefined;
    let cancelled = false;
    (async () => {
      const { gsap } = await import("gsap");
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");
      if (cancelled || !wrap.current || !inner.current) return;
      gsap.registerPlugin(ScrollTrigger);
      ctx = gsap.context(() => {
        gsap.fromTo(
          wrap.current,
          { clipPath: "inset(18% 12% 18% 12% round 4px)" },
          { clipPath: "inset(0% 0% 0% 0% round 0px)", ease: "none", scrollTrigger: { trigger: wrap.current, start: "top 85%", end: "center 55%", scrub: 0.6 } },
        );
        gsap.fromTo(inner.current, { scale: 1.18, yPercent: -4 }, { scale: 1, yPercent: 4, ease: "none", scrollTrigger: { trigger: wrap.current, start: "top bottom", end: "bottom top", scrub: true } });
      });
    })();
    return () => {
      cancelled = true;
      ctx?.revert();
    };
  }, []);
  return (
    <figure>
      <div ref={wrap} className="relative h-[62vh] min-h-[340px] overflow-hidden md:h-[88vh]">
        <div ref={inner} className="absolute inset-0 will-change-transform">
          <Image src={src} alt={alt} fill sizes="100vw" className="object-cover" />
        </div>
        <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-ink/30" />
      </div>
      {caption && <figcaption className="mx-auto max-w-[1600px] px-5 pt-4 text-xs uppercase tracking-[0.2em] text-mist md:px-10">{caption}</figcaption>}
    </figure>
  );
}
