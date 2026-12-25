import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "PusatPerizinan.com — Pendirian PT Perseorangan 1 Hari",
    short_name: "PusatPerizinan",
    description:
      "Pendirian PT Perseorangan sah 1 hari — mulai Rp750rb. Cukup KTP + NPWP + alamat, tanpa notaris. Payung hukum GConsultant, jalur resmi OSS-RBA & Kemenkumham RI. Bayar QRIS resmi.",
    start_url: "/",
    display: "standalone",
    background_color: "#FBFAFF",
    theme_color: "#7C3AED",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/icon-maskable-192.png", sizes: "192x192", type: "image/png", purpose: "maskable" },
      { src: "/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
