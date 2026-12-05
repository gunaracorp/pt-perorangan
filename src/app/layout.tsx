import type { Metadata, Viewport } from "next";
import { Playfair_Display, Manrope } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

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
  metadataBase: new URL("https://pusatperizinan.com"),
  title: "Pendirian PT Perseorangan — 1 Hari Jadi, Mulai Rp750rb | PusatPerizinan.com",
  description:
    "Pendirian PT Perseorangan resmi di PusatPerizinan.com — payung hukum GConsultant terdaftar Kemenkumham RI (AHU-038293.AH.01.30.Tahun 2024), ISO 9001:2015. PT sah 1 hari kerja: cukup KTP + NPWP + alamat, tanpa notaris. NIB + Sertifikat Pendaftaran + Akta via OSS-RBA. Bayar QRIS resmi, mulai Rp750.000 dari normal Rp2.000.000. Melayani 38 provinsi.",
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
    "GConsultant",
    "gconsultant.web.id",
    "jasa perizinan usaha",
    "konsultan perizinan terpercaya",
    "PT perseorangan gratis konsultasi",
  ],
  authors: [{ name: "PusatPerizinan.com — GConsultant", url: "https://pusatperizinan.com" }],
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
    url: "https://pusatperizinan.com",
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
  icons: { icon: "/logo.svg", apple: "/logo.svg" },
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
        {children}
        <Toaster />
      </body>
    </html>
  );
}
