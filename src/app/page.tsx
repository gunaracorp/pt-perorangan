import { Preloader } from "@/components/landing/preloader";
import { Navbar } from "@/components/landing/navbar";
import { Hero } from "@/components/landing/hero";
import { InstitutionMarquee } from "@/components/landing/marquee";
import { Advantages } from "@/components/landing/advantages";
import { Comparison } from "@/components/landing/comparison";
import { Process } from "@/components/landing/process";
import { DocRequirements } from "@/components/landing/doc-requirements";
import { Pricing } from "@/components/landing/pricing";
import { RoiCalculator } from "@/components/landing/roi-calculator";
import { Testimonials } from "@/components/landing/testimonials";
import { Payment } from "@/components/landing/payment";
import { Faq } from "@/components/landing/faq";
import { RegistrationForm } from "@/components/landing/registration-form";
import { FinalCta, Footer } from "@/components/landing/footer-cta";
import { FloatingWhatsApp, CursorGlow } from "@/components/landing/floating";
import { LiveFeed } from "@/components/landing/live-feed";
import { StickyCta } from "@/components/landing/sticky-cta";
import { FAQS, PRICING_TIERS, EMAIL, DOMAIN_MAIN_URL, DOMAIN_ALT_URL, WA_NUMBER, QRIS_NMID, OFFICE_ADDRESS, JAKARTA_ADDRESS } from "@/lib/landing-constants";

/* Structured data: Organization + WebSite + Product offers + FAQ */
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${DOMAIN_MAIN_URL}/#organization`,
      name: "PusatPerizinan.com",
      legalName: "GConsultant — Payung Hukum PusatPerizinan.com",
      url: DOMAIN_MAIN_URL,
      email: EMAIL,
      telephone: `+${WA_NUMBER}`,
      description:
        "PusatPerizinan.com — jasa pendirian PT Perseorangan, perizinan usaha, website company profile, dan sistem internal perusahaan. Di bawah payung hukum GConsultant (terdaftar Kemenkumham RI, ISO 9001:2015). Melayani 38 provinsi Indonesia.",
      logo: `${DOMAIN_MAIN_URL}/logo.svg`,
      image: `${DOMAIN_MAIN_URL}/og-image.jpg`,
      sameAs: [DOMAIN_MAIN_URL, DOMAIN_ALT_URL],
      parentOrganization: {
        "@type": "Organization",
        name: "GConsultant",
        url: DOMAIN_ALT_URL,
      },
      contactPoint: [
        {
          "@type": "ContactPoint",
          telephone: `+${WA_NUMBER}`,
          contactType: "customer service",
          availableLanguage: ["id"],
        },
      ],
      address: [
        {
          "@type": "PostalAddress",
          streetAddress: "Andalusia Garden Cluster Granada No.11, Jln. Abdi Negara II",
          addressLocality: "Tasikmalaya",
          addressRegion: "Jawa Barat",
          postalCode: "46115",
          addressCountry: "ID",
        },
        {
          "@type": "PostalAddress",
          streetAddress: "Indonesia Stock Exchange Tower 1 Level 3, Unit 304, Jl. Jend. Sudirman Kav 52-53, Senayan",
          addressLocality: "Jakarta Selatan",
          addressRegion: "DKI Jakarta",
          postalCode: "12190",
          addressCountry: "ID",
        },
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${DOMAIN_MAIN_URL}/#website`,
      name: "PusatPerizinan.com",
      url: DOMAIN_MAIN_URL,
      inLanguage: "id-ID",
      publisher: { "@id": `${DOMAIN_MAIN_URL}/#organization` },
    },
    {
      "@type": "Product",
      name: "Jasa Pendirian PT Perseorangan — PusatPerizinan.com",
      description:
        "Pendirian PT Perseorangan (Perseroan Perseorangan) sah dalam 1 hari kerja: NIB, Sertifikat Pendaftaran, Akta Perseorangan. Cukup KTP + NPWP + alamat, tanpa notaris. Bayar QRIS resmi a.n. PusatPerizinan.com.",
      brand: { "@type": "Brand", name: "PusatPerizinan.com" },
      offers: PRICING_TIERS.map((t) => ({
        "@type": "Offer",
        name: `${t.name} — ${t.subtitle}`,
        description: t.tagline,
        price: Number(t.price.replace(/\./g, "")),
        priceCurrency: "IDR",
        availability: "https://schema.org/InStock",
        url: DOMAIN_MAIN_URL,
      })),
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: "4.9",
        reviewCount: "1200",
      },
    },
    {
      "@type": "FAQPage",
      mainEntity: FAQS.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ],
};

export default function Home() {
  return (
    <div className="relative min-h-screen flex flex-col bg-[#FBFAFF]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="grain-overlay" aria-hidden="true" />
      <Preloader />
      <CursorGlow />
      <Navbar />
      <main className="flex-1">
        <Hero />
        <InstitutionMarquee />
        <Advantages />
        <Comparison />
        <Process />
        <DocRequirements />
        <Pricing />
        <RoiCalculator />
        <Testimonials />
        <Payment />
        <Faq />
        <RegistrationForm />
        <FinalCta />
      </main>
      <Footer />
      <FloatingWhatsApp />
      <LiveFeed />
      <StickyCta />
    </div>
  );
}
