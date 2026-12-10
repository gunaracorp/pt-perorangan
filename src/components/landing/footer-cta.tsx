"use client";

import { Globe, Mail, MapPin, ShieldCheck, Sparkles, QrCode } from "lucide-react";
import { Reveal } from "./reveal";
import {
  waLink,
  WA_DEFAULT_MSG,
  WA_NUMBER,
  WA_DISPLAY,
  EMAIL,
  DOMAIN_MAIN,
  DOMAIN_MAIN_URL,
  DOMAIN_ALT,
  DOMAIN_ALT_URL,
  QRIS_MERCHANT,
  QRIS_NMID,
  OFFICE_ADDRESS,
  JAKARTA_ADDRESS,
  LEGAL_UMBRELLA,
  LEGAL_REG,
} from "@/lib/landing-constants";

export function FinalCta() {
  return (
    <section className="relative overflow-hidden border-t border-[#7C3AED]/10 py-24 md:py-28">
      <div className="aurora left-[30%] top-[-20%] h-[360px] w-[520px] bg-[#7C3AED]/14" />
      <GoldDust />

      <div className="relative z-10 mx-auto max-w-4xl px-4 text-center md:px-8">
        <Reveal>
          <p className="text-[11px] font-bold tracking-[0.34em] text-[#7C3AED]">
            SAATNYA BISNIS ANDA DIKENALI NEGARA
          </p>
          <h2 className="font-serif-lux mt-5 text-3xl font-bold leading-[1.12] text-[#241A4F] md:text-[3.4rem]">
            Besok, Bisnis Anda Bisa Sudah{" "}
            <span className="text-gold-grad italic shine-wrap shine-sweep">Resmi & Siap Naik Kelas</span>
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-[15px] leading-relaxed text-[#241A4F]/60">
            Setiap hari tanpa legalitas adalah tender yang hilang, marketplace yang
            memblokir, dan mitra yang ragu. Konsultasi gratis sekarang — tim kami menjawab
            cepat di jam kerja.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href={waLink(WA_DEFAULT_MSG)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold flex items-center gap-2.5 rounded-full px-9 py-4 text-[15px] font-bold"
            >
              <Sparkles className="h-4.5 w-4.5" />
              Chat WhatsApp Sekarang
            </a>
            <a
              href={`mailto:${EMAIL}`}
              className="glass gold-hairline flex items-center gap-2.5 rounded-full px-9 py-4 text-[15px] font-semibold text-[#241A4F] transition-colors hover:bg-[#7C3AED]/10 hover:text-[#6D28D9]"
            >
              <Mail className="h-4.5 w-4.5 text-[#7C3AED]" />
              Kirim Email
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function GoldDust() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {[
        { l: "8%", t: "30%", d: "0s", s: "h-1.5 w-1.5" },
        { l: "22%", t: "70%", d: "1.2s", s: "h-1 w-1" },
        { l: "46%", t: "18%", d: "0.6s", s: "h-2 w-2" },
        { l: "63%", t: "58%", d: "2s", s: "h-1 w-1" },
        { l: "82%", t: "28%", d: "0.3s", s: "h-1.5 w-1.5" },
        { l: "92%", t: "66%", d: "1.6s", s: "h-1 w-1" },
        { l: "35%", t: "82%", d: "2.4s", s: "h-1.5 w-1.5" },
        { l: "72%", t: "86%", d: "0.9s", s: "h-1 w-1" },
      ].map((p, i) => (
        <span
          key={i}
          className={`float-slow absolute rounded-full bg-[#6D28D9]/70 blur-[1px] ${p.s}`}
          style={{ left: p.l, top: p.t, animationDelay: p.d }}
        />
      ))}
    </div>
  );
}

export function Footer() {
  return (
    <footer className="mt-auto border-t border-[#7C3AED]/12 bg-[#FBFAFF]">
      <div className="mx-auto max-w-7xl px-4 py-14 md:px-8">
        <div className="grid gap-10 md:grid-cols-4">
          {/* brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#7C3AED]/40 bg-gradient-to-br from-[#F1ECFE] to-[#F3F0FE]">
                <span className="font-serif-lux text-gold-grad text-xl font-bold">P</span>
              </span>
              <div className="leading-none">
                <p className="font-serif-lux text-[15px] font-semibold tracking-[0.18em] text-[#241A4F]">
                  PUSATPERIZINAN
                </p>
                <p className="mt-1 text-[8px] tracking-[0.4em] text-[#7C3AED]/80">
                  .COM · GCONSULTANT
                </p>
              </div>
            </div>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-[#241A4F]/55">
              Gerbang legalitas bisnis Indonesia — gerbang utama jaringan{" "}
              {LEGAL_UMBRELLA}. Beroperasi di bawah payung hukum badan usaha resmi,
              tersertifikasi ISO 9001:2015, melayani 38 provinsi Indonesia dengan 500+
              jenis perizinan. Semua pembayaran aman via QRIS resmi atas nama{" "}
              {QRIS_MERCHANT} — tanpa rekening pribadi.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-2">
              <span className="rounded-full border border-[#7C3AED]/25 bg-[#7C3AED]/5 px-3 py-1.5 text-[10px] font-bold tracking-[0.14em] text-[#7C3AED]">
                ISO 9001:2015
              </span>
              <span className="rounded-full border border-[#7C3AED]/25 bg-[#7C3AED]/5 px-3 py-1.5 text-[10px] font-bold tracking-[0.14em] text-[#7C3AED]">
                KEMENKUMHAM RI
              </span>
              <span className="rounded-full border border-[#7C3AED]/25 bg-[#7C3AED]/5 px-3 py-1.5 text-[10px] font-bold tracking-[0.14em] text-[#7C3AED]">
                PAYUNG HUKUM {LEGAL_UMBRELLA.toUpperCase()}
              </span>
            </div>
          </div>

          {/* contact */}
          <div>
            <h4 className="text-[11px] font-bold uppercase tracking-[0.26em] text-[#7C3AED]">
              Kontak & Kantor Resmi
            </h4>
            <ul className="mt-5 flex flex-col gap-3.5 text-sm text-[#241A4F]/60">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#7C3AED]/70" />
                <span>
                  <span className="font-semibold text-[#241A4F]/80">Kantor Pusat — Tasikmalaya:</span>{" "}
                  {OFFICE_ADDRESS}
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#7C3AED]/70" />
                <span>
                  <span className="font-semibold text-[#241A4F]/80">Kantor Perwakilan — Jakarta:</span>{" "}
                  {JAKARTA_ADDRESS}
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#7C3AED]/70" />
                <a href={`mailto:${EMAIL}`} className="transition-colors hover:text-[#6D28D9]">
                  {EMAIL}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Globe className="mt-0.5 h-4 w-4 shrink-0 text-[#7C3AED]/70" />
                <span>
                  <a
                    href={DOMAIN_MAIN_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-[#241A4F] transition-colors hover:text-[#6D28D9]"
                  >
                    {DOMAIN_MAIN}
                  </a>
                  <span className="text-[#241A4F]/40"> — domain utama</span>
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Globe className="mt-0.5 h-4 w-4 shrink-0 text-[#7C3AED]/70" />
                <span>
                  <a
                    href={DOMAIN_ALT_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-[#241A4F] transition-colors hover:text-[#6D28D9]"
                  >
                    {DOMAIN_ALT}
                  </a>
                  <span className="text-[#241A4F]/40"> — situs resmi payung hukum {LEGAL_UMBRELLA}</span>
                </span>
              </li>
            </ul>
          </div>

          {/* payment */}
          <div>
            <h4 className="text-[11px] font-bold uppercase tracking-[0.26em] text-[#7C3AED]">
              Pembayaran Resmi
            </h4>
            <div className="glass gold-hairline mt-5 rounded-xl px-4 py-4">
              <div className="flex items-center gap-2.5">
                <QrCode className="h-5 w-5 shrink-0 text-[#7C3AED]" />
                <p className="text-sm font-bold text-[#241A4F]">
                  QRIS {QRIS_MERCHANT}
                </p>
              </div>
              <p className="mt-2 font-mono text-xs font-bold tracking-[0.12em] text-[#6D28D9]">
                NMID {QRIS_NMID}
              </p>
              <p className="mt-1 text-xs text-[#241A4F]/55">
                GoPay · OVO · DANA · ShopeePay · m-banking semua bank
              </p>
            </div>
            <p className="mt-4 flex items-start gap-2 text-[11px] leading-relaxed text-[#241A4F]/40">
              <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#25D366]/70" />
              Satu-satunya kanal pembayaran resmi. Kami tidak pernah memakai rekening
              pribadi. Waspadai penipuan.
            </p>
          </div>
        </div>

        <div className="mt-12 border-t border-[#7C3AED]/10 pt-7">
          <p className="text-center text-xs leading-relaxed text-[#241A4F]/40">
            © {new Date().getFullYear()} {DOMAIN_MAIN}. Seluruh hak cipta dilindungi. Beroperasi di bawah payung
            hukum {LEGAL_UMBRELLA} — badan usaha resmi terdaftar Kemenkumham RI ({LEGAL_REG}) ·{" "}
            <a href={DOMAIN_MAIN_URL} target="_blank" rel="noopener noreferrer" className="font-semibold text-[#6D28D9] transition-colors hover:text-[#4C1D95]">
              {DOMAIN_MAIN}
            </a>{" "}
            ·{" "}
            <a href={DOMAIN_ALT_URL} target="_blank" rel="noopener noreferrer" className="font-semibold text-[#6D28D9] transition-colors hover:text-[#4C1D95]">
              {DOMAIN_ALT}
            </a>
          </p>
          <p className="mt-2 text-center text-[11px] text-[#241A4F]/30">
            Website resmi {DOMAIN_MAIN}. Pembayaran hanya via QRIS resmi NMID {QRIS_NMID} a.n.{" "}
            {QRIS_MERCHANT}. WhatsApp{" "}
            <a
              href={`https://wa.me/${WA_NUMBER}`}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#6D28D9] transition-colors hover:text-[#4C1D95]"
            >
              {WA_DISPLAY}
            </a>.
          </p>
        </div>
      </div>
    </footer>
  );
}
