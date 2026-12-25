import type { Metadata, Viewport } from "next";
import { Playfair_Display, Manrope } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { DOMAIN_LIVE_URL } from "@/lib/landing-constants";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  style: ["normal", "italic"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(DOMAIN_LIVE_URL),
  title: "Pendirian PT Perseorangan — 1 Hari Jadi, Mulai Rp750rb | PusatPerizinan.com",
  description:
    "Pendirian PT Perseorangan resmi 1 hari kerja: cukup KTP + NPWP + alamat, tanpa notaris. NIB, Akta & Sertifikat via OSS-RBA. Mulai Rp750rb, bayar QRIS — konsultasi gratis.",
  keywords: [
    "pendirian PT perseorangan",
    "perseroan perseorangan",
    "PT perorangan 1 hari",
    "NIB PT perseorangan",
    "sertifikat pendaftaran PT",
    "akta perseorangan",
    "PT tanpa notaris",
    "biaya pendirian PT perseorangan",
    "jasa pendirian PT murah",
    "badan hukum UMKM",
    "PT perseorangan OSS RBA",
    "cara mendirikan PT sendiri",
    "website company profile PT",
    "sistem internal perusahaan",
    "pusat perizinan",
    "pusatperizinan.com",
    "PusatPerizinan",
    "ptperorangan.web.id",
    "pt perorangan web id",
    "GConsultant",
    "gconsultant.web.id",
    "jasa perizinan usaha",
    "konsultan perizinan terpercaya",
    "PT perseorangan gratis konsultasi",
  ],
  authors: [{ name: "PusatPerizinan.com — GConsultant", url: DOMAIN_LIVE_URL }],
  creator: "PusatPerizinan.com",
  publisher: "GConsultant (payung hukum PusatPerizinan.com)",
  alternates: {
    canonical: "/",
    languages: { "id-ID": "/" },
  },
  category: "business",
  openGraph: {
    title: "PT Perseorangan Sah dalam 1 Hari Kerja — Mulai Rp750rb | PusatPerizinan.com",
    description:
      "Cukup KTP + NPWP + alamat, tanpa notaris. NIB + Sertifikat Pendaftaran + Akta Perseorangan terbit via jalur resmi OSS-RBA & Kemenkumham RI. Payung hukum GConsultant — ISO 9001:2015. Bayar QRIS resmi. Konsultasi gratis via WhatsApp.",
    siteName: "PusatPerizinan.com",
    url: "/",
    type: "website",
    locale: "id_ID",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Pendirian PT Perseorangan 1 hari jadi — PusatPerizinan.com",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "PT Perseorangan Sah dalam 1 Hari — PusatPerizinan.com",
    description:
      "Cukup KTP + NPWP + alamat. Mulai Rp750rb dari normal Rp2jt. Payung hukum GConsultant — ISO 9001:2015. Bayar QRIS resmi.",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  verification: {
    google: "google0250c961172ff37b",
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48" },
      { url: "/icon-192.png", type: "image/png", sizes: "192x192" },
      { url: "/icon-512.png", type: "image/png", sizes: "512x512" },
    ],
    apple: "/apple-touch-icon.png",
  },
  other: {
    "geo.region": "ID-JB",
    "geo.placename": "Tasikmalaya, Jakarta Selatan",
  },
};

export const viewport: Viewport = {
  themeColor: "#FBFAFF",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" suppressHydrationWarning>
      <body
        className={`${playfair.variable} ${manrope.variable} antialiased bg-[#FBFAFF] text-[#241A4F]`}
      >
        {/* Fallback no-JS: preloader disembunyikan & animasi reveal dimatikan
            agar crawler/non-JS user tidak melihat halaman kosong (SEO + a11y). */}
        <noscript>
          <style>{`
            .preloader-nojs { display: none !important; }
            .reveal, .split-words .word-rise { opacity: 1 !important; transform: none !important; }
          `}</style>
        </noscript>
        {children}
        <Toaster />
      </body>
    </html>
  );
}
