"use client";

import { useState } from "react";
import Image from "next/image";
import {
  Copy,
  Check,
  ShieldAlert,
  ShieldCheck,
  Lock,
  QrCode,
  Smartphone,
  MapPin,
  Building2,
  MessageCircle,
  ScanLine,
  Send,
  BadgeCheck,
} from "lucide-react";
import { Reveal, useTilt } from "./reveal";
import { toast } from "@/hooks/use-toast";
import {
  WA_DISPLAY,
  waLink,
  QRIS_MERCHANT,
  QRIS_NMID,
  QRIS_IMAGE,
  OFFICE_ADDRESS,
  JAKARTA_ADDRESS,
  LEGAL_UMBRELLA,
  LEGAL_REG,
} from "@/lib/landing-constants";

const PAY_STEPS = [
  {
    icon: ScanLine,
    title: "1 — Scan QRIS",
    desc: "Scan QR di samping dengan GoPay, OVO, DANA, ShopeePay, LinkAja, atau m-banking apa pun (BCA, BRI, Mandiri, BNI).",
  },
  {
    icon: QrCode,
    title: "2 — Bayar Sesuai Paket",
    desc: `Pastikan penerima tertera merchant resmi ${QRIS_MERCHANT} — bukan nama pribadi. Cek NMID ${QRIS_NMID} di struk Anda.`,
  },
  {
    icon: Send,
    title: "3 — Kirim Bukti + 3 Dokumen",
    desc: `Kirim bukti bayar + foto KTP, NPWP, dan alamat usaha ke WhatsApp resmi ${WA_DISPLAY}. PT langsung diproses 1×24 jam.`,
  },
];

export function Payment() {
  const [copied, setCopied] = useState(false);
  const [flash, setFlash] = useState(false);
  const tiltRef = useTilt<HTMLDivElement>(5);

  const copyNmid = async () => {
    try {
      await navigator.clipboard.writeText(QRIS_NMID);
    } catch {
      // clipboard API may be unavailable — fallback
      const ta = document.createElement("textarea");
      ta.value = QRIS_NMID;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
    }
    setCopied(true);
    setFlash(true);
    toast({
      title: "NMID tersalin",
      description: `Bandingkan dengan NMID di struk pembayaran Anda: ${QRIS_NMID}`,
    });
    window.setTimeout(() => setCopied(false), 2600);
    window.setTimeout(() => setFlash(false), 800);
  };

  return (
    <section
      id="pembayaran"
      className="relative overflow-hidden border-y border-[#7C3AED]/10 bg-[#F6F4FE]/60 py-24 md:py-32"
    >
      <div className="aurora right-[15%] top-[10%] h-[320px] w-[480px] bg-[#7C3AED]/10" />

      <div className="relative z-10 mx-auto max-w-5xl px-4 md:px-8">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="text-[11px] font-bold tracking-[0.34em] text-[#7C3AED]">
            PEMBAYARAN RESMI
          </p>
          <h2 className="font-serif-lux mt-4 text-3xl font-bold leading-tight text-[#241A4F] md:text-5xl">
            Scan <span className="text-gold-grad italic">QRIS Resmi</span>{" "}
            {QRIS_MERCHANT} — PT Langsung Diproses
          </h2>
          <p className="mt-5 text-[15px] leading-relaxed text-[#241A4F]/60">
            Satu-satunya kanal pembayaran resmi: QRIS nasional atas nama merchant{" "}
            <span className="font-semibold text-[#6D28D9]">{QRIS_MERCHANT}</span> (NMID{" "}
            {QRIS_NMID}) — terdaftar resmi di sistem QRIS nasional.{" "}
            <span className="font-semibold text-[#241A4F]">
              Kami tidak pernah memakai rekening pribadi.
            </span>{" "}
            Setelah bayar, kirim bukti + KTP, NPWP, dan alamat ke WhatsApp resmi kami —
            pendirian PT Perseorangan Anda langsung diproses 1×24 jam.
          </p>
        </Reveal>

        <div className="mx-auto mt-12 grid max-w-4xl gap-8 md:grid-cols-2">
          {/* QRIS hero card */}
          <Reveal delay={150} variant="scale">
            <div ref={tiltRef} className="tilt-card h-full">
              <div className="glass-strong gold-hairline glow-gold relative flex h-full flex-col overflow-hidden rounded-3xl p-8">
                <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-[#6D28D9] to-transparent" />

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <QrCode className="h-6 w-6 text-[#7C3AED]" />
                    <div>
                      <p className="font-serif-lux text-lg font-bold tracking-[0.22em] text-[#241A4F]">
                        QRIS NASIONAL
                      </p>
                      <p className="text-[10px] tracking-[0.24em] text-[#241A4F]/45">
                        SATU QRIS UNTUK SEMUA
                      </p>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#25D366]/30 bg-[#25D366]/10 px-3 py-1.5 text-[10px] font-bold tracking-[0.12em] text-[#4ade80]">
                    <Lock className="h-3 w-3" />
                    BER-NMID RESMI
                  </span>
                </div>

                <div className="mt-6 flex justify-center">
                  <Image
                    src={QRIS_IMAGE}
                    alt={`QRIS pembayaran resmi ${QRIS_MERCHANT} — NMID ${QRIS_NMID}. Scan dengan GoPay, OVO, DANA, ShopeePay, atau m-banking apa pun.`}
                    width={252}
                    height={378}
                    className="w-full max-w-[252px] rounded-2xl border border-[#7C3AED]/20 shadow-[0_18px_50px_-20px_rgba(76,29,149,0.4)]"
                  />
                </div>

                <div className="mt-5 text-center">
                  <p className="text-sm text-[#241A4F]/60">
                    Merchant resmi —{" "}
                    <span className="font-semibold text-[#241A4F]">{QRIS_MERCHANT}</span>
                  </p>
                  <button
                    onClick={copyNmid}
                    className={`mx-auto mt-2 flex items-center gap-2 rounded-full border border-[#7C3AED]/25 bg-[#7C3AED]/5 px-4 py-1.5 transition-colors hover:bg-[#7C3AED]/12 ${
                      flash ? "copy-flash" : ""
                    }`}
                  >
                    <span className="font-mono text-[11px] tracking-[0.14em] text-[#6D28D9]">
                      NMID {QRIS_NMID}
                    </span>
                    {copied ? (
                      <Check className="h-3.5 w-3.5 text-[#4ade80]" />
                    ) : (
                      <Copy className="h-3.5 w-3.5 text-[#7C3AED]" />
                    )}
                  </button>
                  <p className="mt-3 flex items-center justify-center gap-2 text-xs leading-relaxed text-[#241A4F]/45">
                    <Smartphone className="h-3.5 w-3.5 shrink-0 text-[#7C3AED]" />
                    GoPay, OVO, DANA, ShopeePay, LinkAja, BCA mobile & semua aplikasi
                    berlogo QRIS
                  </p>
                </div>

                <p className="mt-auto pt-4 text-center text-xs leading-relaxed text-[#241A4F]/45">
                  Setelah scan & bayar: kirim bukti + KTP, NPWP, alamat ke{" "}
                  <span className="font-semibold text-[#6D28D9]">{WA_DISPLAY}</span> — PT
                  diproses 1×24 jam
                </p>
              </div>
            </div>
          </Reveal>

          {/* How-to-pay card */}
          <Reveal delay={230} variant="scale">
            <div className="glass-strong gold-hairline glow-gold relative flex h-full flex-col overflow-hidden rounded-3xl p-8">
              <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-[#6D28D9] to-transparent" />

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <BadgeCheck className="h-6 w-6 text-[#7C3AED]" />
                  <div>
                    <p className="font-serif-lux text-lg font-bold tracking-[0.22em] text-[#241A4F]">
                      CARA BAYAR
                    </p>
                    <p className="text-[10px] tracking-[0.24em] text-[#241A4F]/45">
                      3 LANGKAH — 10 MENIT SELESAI
                    </p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#25D366]/30 bg-[#25D366]/10 px-3 py-1.5 text-[10px] font-bold tracking-[0.12em] text-[#4ade80]">
                  <ShieldCheck className="h-3 w-3" />
                  TANPA REKENING PRIBADI
                </span>
              </div>

              <div className="mt-7 flex flex-col gap-5">
                {PAY_STEPS.map((s) => (
                  <div key={s.title} className="flex items-start gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-[#7C3AED]/25 bg-[#7C3AED]/10">
                      <s.icon className="h-5 w-5 text-[#6D28D9]" />
                    </span>
                    <div>
                      <p className="text-sm font-bold text-[#241A4F]">{s.title}</p>
                      <p className="mt-1 text-xs leading-relaxed text-[#241A4F]/55">
                        {s.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-7 rounded-2xl border border-[#25D366]/25 bg-[#25D366]/8 px-5 py-4">
                <p className="text-[10px] font-bold tracking-[0.2em] text-[#25D366]">
                  VERIFIKASI KEASLIAN
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#241A4F]/65">
                  NMID {QRIS_NMID} tercetak di setiap struk transaksi. Bila struk Anda
                  menunjukkan nama merchant lain — berhenti, dan laporkan ke WhatsApp
                  resmi kami.
                </p>
              </div>

              <a
                href={waLink(
                  `Halo PusatPerizinan.com! Saya sudah BAYAR VIA QRIS (NMID ${QRIS_NMID}). Berikut bukti pembayaran + KTP + NPWP + alamat usaha saya. Mohon PT Perseorangan saya diproses sekarang!`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold mt-auto flex items-center justify-center gap-2.5 rounded-full py-4 text-sm font-bold"
              >
                <MessageCircle className="h-4.5 w-4.5" />
                Kirim Bukti Bayar via WhatsApp
              </a>
              <p className="mt-4 text-center text-xs leading-relaxed text-[#241A4F]/45">
                WhatsApp resmi{" "}
                <span className="font-semibold text-[#6D28D9]">{WA_DISPLAY}</span> — dijawab
                tim di jam kerja
              </p>
            </div>
          </Reveal>
        </div>

        <Reveal delay={220} className="mt-8">
          <div className="mx-auto flex max-w-4xl flex-col gap-4 md:flex-row md:items-start">
            <div className="flex flex-1 items-start gap-4 rounded-2xl border border-red-400/20 bg-red-500/[0.06] px-6 py-5">
              <ShieldAlert className="mt-0.5 h-5.5 w-5.5 shrink-0 text-red-400/90" />
              <p className="text-sm leading-relaxed text-[#241A4F]/70">
                <span className="font-bold text-red-300">Waspadai penipuan!</span>{" "}
                Pembayaran HANYA via QRIS ber-NMID {QRIS_NMID} a.n. {QRIS_MERCHANT}.{" "}
                <span className="font-semibold">
                  Kami tidak memiliki dan tidak pernah memakai rekening pribadi mana pun.
                </span>{" "}
                Bila ada pihak meminta transfer ke rekening/QR lain dengan
                mengatasnamakan kami — tolak dan laporkan segera ke WhatsApp resmi kami.
              </p>
            </div>
            <div className="flex items-start gap-3 rounded-2xl border border-[#7C3AED]/20 bg-[#7C3AED]/[0.05] px-6 py-5 md:max-w-[360px]">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#7C3AED]/80" />
              <div className="text-xs leading-relaxed text-[#241A4F]/60">
                <p>
                  <span className="font-bold text-[#241A4F]">Kantor Pusat:</span>{" "}
                  {OFFICE_ADDRESS}
                </p>
                <p className="mt-2">
                  <span className="font-bold text-[#241A4F]">Kantor Perwakilan:</span>{" "}
                  {JAKARTA_ADDRESS}
                </p>
                <p className="mt-2 flex items-center gap-1.5">
                  <Building2 className="h-3.5 w-3.5 shrink-0 text-[#7C3AED]/80" />
                  Payung hukum {LEGAL_UMBRELLA} — {LEGAL_REG}. Kunjungan dengan
                  appointment WhatsApp.
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
