"use client";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { sceneMode } from "@/lib/webgl";
import { Arrow } from "../Icons";
import type { Finish } from "../hero/HeroScene";
import { zones } from "./zones";

const ShowroomScene = dynamic(() => import("./ShowroomScene"), { ssr: false });

/**
 * Homepage section: a 3D car the visitor can spin, with hotspots for each area of the car.
 * The zone list beside it is the accessible, no-WebGL route to the same links.
 */
export default function Showroom() {
  const box = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<"poster" | "full" | "lite">("poster");
  const [ready, setReady] = useState(false);
  const [active, setActive] = useState(false);
  const [touch, setTouch] = useState(false);
  const [selected, setSelected] = useState<string>(zones[0].id);
  const [userPicked, setUserPicked] = useState(false);
  const finish: Finish = "white";

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    setTouch(window.matchMedia("(pointer: coarse)").matches);
    let started = false;
    const io = new IntersectionObserver(
      ([e]) => {
        setActive(e.isIntersecting);
        // Load the scene only when the section approaches the viewport.
        if (e.isIntersecting && !started) {
          started = true;
          const m = sceneMode();
          if (m) setMode(m);
        }
      },
      { rootMargin: "300px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const pick = (id: string) => {
    setSelected(id);
    setUserPicked(true);
  };
  const zone = zones.find((z) => z.id === selected) ?? zones[0];

  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
      <div ref={box} className="relative aspect-[4/3] overflow-hidden rounded-sm border border-line bg-ink lg:col-span-8 lg:aspect-[16/10]">
        <Image
          src="/media/hero/hero-poster.webp"
          alt=""
          fill
          sizes="(min-width:1024px) 66vw, 100vw"
          className={`object-cover transition-opacity duration-1000 ${ready ? "opacity-0" : "opacity-100"}`}
        />
        {mode !== "poster" && (
          <div className={`absolute inset-0 transition-opacity duration-1000 ${ready ? "opacity-100" : "opacity-0"}`}>
            <ShowroomScene
              lite={mode === "lite"}
              touch={touch}
              active={active}
              selected={userPicked ? selected : null}
              onSelect={pick}
              onReady={() => setReady(true)}
              finish={finish}
            />
          </div>
        )}
        <div className="pointer-events-none absolute inset-x-0 top-0 flex items-center justify-between p-4 text-[0.68rem] uppercase tracking-[0.24em] text-mist md:p-6">
          <span className="flex items-center gap-2">
            <span aria-hidden className={`h-1.5 w-1.5 rounded-full ${ready ? "animate-pulse bg-champagne" : "bg-mist/50"}`} />
            {ready ? "Live 3D" : "3D preview"}
          </span>
          {ready && <span>{touch ? "Tap a + to explore" : "Drag to rotate · click a +"}</span>}
        </div>
      </div>

      <div className="flex flex-col lg:col-span-4">
        <ul role="tablist" aria-label="Areas of the car" className="border-t border-line">
          {zones.map((z, i) => (
            <li key={z.id} role="presentation" className="border-b border-line">
              <button
                type="button"
                role="tab"
                aria-selected={selected === z.id}
                aria-controls="showroom-panel"
                onClick={() => pick(z.id)}
                className={`flex w-full items-center gap-4 py-4 text-left transition-colors ${selected === z.id ? "text-bone" : "text-mist hover:text-silver"}`}
              >
                <span className="tabular text-xs text-champagne/80">{String(i + 1).padStart(2, "0")}</span>
                <span className="text-lg font-medium">{z.label}</span>
              </button>
            </li>
          ))}
        </ul>
        <div id="showroom-panel" role="tabpanel" aria-live="polite" className="mt-8">
          <p className="body-copy">{zone.text}</p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {zone.services.map((s) => (
              <li key={s.href}>
                <Link href={s.href} className="chip inline-flex items-center gap-2 hover:border-champagne hover:text-champagne">
                  {s.name} <Arrow className="h-3.5 w-3.5" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
