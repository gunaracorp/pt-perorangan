"use client";

import { useEffect, useState } from "react";
import { Globe, Menu, X, ShieldCheck, Sparkles } from "lucide-react";
import { waLink, WA_DEFAULT_MSG, DOMAIN_MAIN } from "@/lib/landing-constants";

const NAV_LINKS = [
  { href: "#keunggulan", label: "Keunggulan" },
  { href: "#paket", label: "Paket & Harga" },
  { href: "#proses", label: "Proses" },
  { href: "#testimoni", label: "Testimoni" },
  { href: "#faq", label: "FAQ" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(y / max, 1) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* V10 — scroll-spy: highlight the section currently in view */
  useEffect(() => {
    const ids = NAV_LINKS.map((l) => l.href.slice(1));
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => !!el);
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        });
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[#FBFAFF]/85 shadow-[0_10px_40px_-18px_rgba(76,29,149,0.28)] backdrop-blur-xl"
          : "bg-transparent"
      }`}
    >
      {/* scroll progress */}
      <div
        className="absolute inset-x-0 top-0 h-[2px] origin-left bg-gradient-to-r from-[#5B21B6] via-[#6D28D9] to-[#7C3AED] transition-transform duration-150"
        style={{ transform: `scaleX(${progress})` }}
      />

      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 md:h-[72px] md:px-8">
        <a href="#" className="group flex items-center gap-3" aria-label="PusatPerizinan.com">
          <span className="relative flex h-10 w-10 items-center justify-center rounded-full border border-[#7C3AED]/40 bg-gradient-to-br from-[#F1ECFE] to-[#F3F0FE]">
            <span className="font-serif-lux text-gold-grad text-xl font-bold">P</span>
            <span className="absolute inset-0 rounded-full bg-[#7C3AED]/10 blur-md transition-opacity group-hover:opacity-100" />
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-serif-lux text-[15px] font-semibold tracking-[0.18em] text-[#241A4F]">
              PUSATPERIZINAN
            </span>
            <span className="mt-1 text-[8px] tracking-[0.4em] text-[#7C3AED]/80">
              .COM · GCONSULTANT
            </span>
          </span>
        </a>

        <div className="hidden items-center gap-8 lg:flex">
          {NAV_LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              aria-current={active === l.href ? "true" : undefined}
              className={`group relative text-[13px] font-medium tracking-wide transition-colors hover:text-[#6D28D9] ${
                active === l.href ? "nav-active" : "text-[#241A4F]/70"
              }`}
            >
              {l.label}
              <span
                className={`absolute -bottom-1.5 left-0 h-px bg-gradient-to-r from-[#7C3AED] to-transparent transition-all duration-300 ${
                  active === l.href ? "w-full" : "w-0 group-hover:w-full"
                }`}
              />
            </a>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden items-center gap-2 rounded-full border border-[#7C3AED]/25 bg-[#7C3AED]/5 px-3 py-1.5 xl:flex">
            <Globe className="h-3.5 w-3.5 text-[#6D28D9]" />
            <span className="text-[10px] font-semibold tracking-[0.14em] text-[#6D28D9]">
              {DOMAIN_MAIN.toUpperCase()}
            </span>
          </div>
          <div className="hidden items-center gap-2 rounded-full border border-[#7C3AED]/25 bg-[#7C3AED]/5 px-3 py-1.5 md:flex">
            <ShieldCheck className="h-3.5 w-3.5 text-[#7C3AED]" />
            <span className="text-[10px] font-semibold tracking-[0.14em] text-[#7C3AED]">
              ISO 9001:2015
            </span>
          </div>
          <a
            href={waLink(WA_DEFAULT_MSG)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gold hidden items-center gap-2 rounded-full px-5 py-2.5 text-[13px] font-bold tracking-wide sm:flex"
          >
            <Sparkles className="h-4 w-4" />
            Daftar — Rp750rb
          </a>
          <button
            onClick={() => setOpen(!open)}
            aria-label="Buka menu"
            aria-expanded={open}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#7C3AED]/30 text-[#241A4F] lg:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* mobile menu */}
      <div
        className={`overflow-hidden bg-[#FBFAFF]/95 backdrop-blur-xl transition-all duration-500 lg:hidden ${
          open ? "max-h-96 border-b border-[#7C3AED]/15" : "max-h-0"
        }`}
      >
        <div className="flex flex-col gap-1 px-6 py-4">
          {NAV_LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="rounded-lg px-3 py-3 text-sm text-[#241A4F]/80 transition-colors hover:bg-[#7C3AED]/10 hover:text-[#6D28D9]"
            >
              {l.label}
            </a>
          ))}
          <a
            href={waLink(WA_DEFAULT_MSG)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gold mt-2 flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-bold"
          >
            <Sparkles className="h-4 w-4" />
            Daftar via WhatsApp
          </a>
        </div>
      </div>
    </header>
  );
}
