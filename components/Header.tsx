"use client";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav, telLink, whatsappLink, business } from "@/lib/site";
import { Close, Phone, WhatsApp, Arrow } from "./Icons";

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const isActive = (href: string) => pathname === href || (href !== "/" && pathname.startsWith(href));

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-500 ${
        scrolled || open ? "bg-ink/80 backdrop-blur-xl border-b border-line" : "bg-transparent border-b border-transparent"
      }`}
    >
      <a href="#main" className="skip">Skip to content</a>
      <div className="mx-auto flex h-[4.5rem] max-w-[1600px] items-center justify-between gap-6 px-5 md:h-20 md:px-10">
        <Link href="/" aria-label={`${business.name} home`} className="relative block h-9 w-[92px] shrink-0 md:h-11 md:w-[112px]">
          <Image src="/brand/station-one-autos-logo.webp" alt={`${business.name} logo`} fill sizes="112px" priority className="object-contain object-left" />
        </Link>

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-9">
            {nav.map((n) => (
              <li key={n.href}>
                <Link
                  href={n.href}
                  aria-current={isActive(n.href) ? "page" : undefined}
                  className={`link-line text-[0.78rem] font-medium tracking-[0.16em] uppercase transition-colors ${isActive(n.href) ? "text-bone" : "text-silver/80 hover:text-bone"}`}
                >
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2 md:gap-3">
          <a href={telLink} className="hidden xl:inline-flex items-center gap-2 text-sm text-silver hover:text-bone tabular">
            <Phone className="w-4 h-4" /> {business.phone}
          </a>
          <a href={telLink} aria-label={`Call ${business.phone}`} className="grid h-11 w-11 place-items-center rounded-full border border-line text-bone lg:hidden">
            <Phone className="w-[18px] h-[18px]" />
          </a>
          <Link href="/contact/#book" className="btn btn-primary hidden sm:inline-flex !min-h-[2.75rem] !px-5">
            Book Appointment
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="grid h-11 w-11 place-items-center rounded-full border border-line lg:hidden"
          >
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
            {open ? (
              <Close className="w-5 h-5" />
            ) : (
              <span aria-hidden className="flex w-[18px] flex-col gap-[5px]">
                <span className="h-px w-full bg-bone" />
                <span className="h-px w-3/4 bg-bone" />
              </span>
            )}
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        hidden={!open}
        className="lg:hidden h-[calc(100dvh-4.5rem)] overflow-y-auto border-t border-line bg-ink px-5 pb-10 pt-6"
      >
        <nav aria-label="Mobile">
          <ul className="divide-y divide-line border-y border-line">
            {[{ href: "/", label: "Home" }, ...nav].map((n, i) => (
              <li key={n.href}>
                <Link href={n.href} className="flex items-baseline justify-between py-4">
                  <span className="display text-[1.9rem]">{n.label}</span>
                  <span className="text-xs text-mist tabular">0{i + 1}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="mt-8 grid gap-3">
          <Link href="/contact/#book" className="btn btn-primary justify-between">Book Your Appointment <Arrow /></Link>
          <a href={whatsappLink()} target="_blank" rel="noopener" className="btn btn-ghost justify-between">WhatsApp Our Experts <WhatsApp className="w-5 h-5" /></a>
        </div>
        <p className="mt-8 text-sm text-mist leading-relaxed">
          {business.address.street}, Dubai<br />{business.hoursLabel}
        </p>
      </div>
    </header>
  );
}
