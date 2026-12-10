/** Brand utama — semua penjualan atas nama PusatPerizinan.com */
export const BRAND = "PusatPerizinan.com";
export const BRAND_SHORT = "PUSATPERIZINAN";
export const BRAND_SUFFIX = ".COM";

/** Payung hukum — badan usaha resmi di balik PusatPerizinan.com */
export const LEGAL_UMBRELLA = "GConsultant";
export const LEGAL_UMBRELLA_URL = "https://gconsultant.web.id";
export const LEGAL_REG =
  "AHU-038293.AH.01.30.Tahun 2024 (Kemenkumham RI)";

export const WA_NUMBER = "6281316516524";
export const WA_DISPLAY = "+62 813-1651-6524";
export const EMAIL = "halo@pusatperizinan.com";

/** Domain deployment aktif (www.ptperorangan.web.id) — WAJIB dipakai untuk
 *  canonical, sitemap, robots.txt, Open Graph & JSON-LD agar Google mengindeks
 *  domain yang benar-benar melayani situs. */
export const DOMAIN_LIVE = "www.ptperorangan.web.id";
export const DOMAIN_LIVE_URL = "https://www.ptperorangan.web.id";

/** Jaringan domain resmi PusatPerizinan.com */
export const DOMAIN_MAIN = "pusatperizinan.com";
export const DOMAIN_MAIN_URL = "https://pusatperizinan.com";
export const DOMAIN_ALT = "gconsultant.web.id";
export const DOMAIN_ALT_URL = "https://gconsultant.web.id";

/** QRIS resmi — SATU-SATUNYA kanal pembayaran, merchant terdaftar pusatperizinan.com.
 *  Tidak ada rekening pribadi — semua pembayaran via QRIS nasional a.n. merchant. */
export const QRIS_MERCHANT = "PusatPerizinan.com";
export const QRIS_NMID = "ID1026629416698";
export const QRIS_IMAGE = "/qris-pusatperizinan.jpg";

/** Alamat kantor resmi — Kantor Pusat & Kantor Perwakilan */
export const OFFICE_ADDRESS =
  "Andalusia Garden Cluster Granada No.11, Jln. Abdi Negara II, Kota Tasikmalaya, Jawa Barat 46115";
export const JAKARTA_ADDRESS =
  "Indonesia Stock Exchange Tower 1 Level 3, Unit 304, Jl. Jend. Sudirman Kav 52-53, Senayan, Kebayoran Baru, Jakarta Selatan 12190";

export function waLink(message: string) {
  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const WA_DEFAULT_MSG =
  "Halo PusatPerizinan.com! Saya mau DAFTAR *Pendirian PT Perseorangan (1 hari jadi, mulai Rp750rb)*. Saya siap bayar via QRIS dan kirim KTP + NPWP + Alamat hari ini. Mohon diproses sekarang!";

export const STATS = [
  { value: 500, suffix: "+", label: "Jenis Perizinan" },
  { value: 38, suffix: "", label: "Provinsi Terjangkau" },
  { value: 15, suffix: "+", label: "Tahun Pengalaman" },
  { value: 98, suffix: "%", label: "Tingkat Keberhasilan" },
];

export const INSTITUTIONS = [
  "OSS RBA",
  "Kemenkumham RI",
  "BPOM",
  "BSN",
  "Halal BPJPH",
  "BKPM",
  "ISO 9001:2015",
  "BNSP",
  "Kemenaker RI",
  "DJKI",
];

export const DOC_REQUIREMENTS = [
  {
    title: "KTP",
    desc: "Foto/scan KTP Anda yang masih berlaku — satu NIK hanya boleh punya satu PT Perseorangan, jadi slotnya eksklusif.",
    icon: "id",
  },
  {
    title: "NPWP",
    desc: "NPWP pribadi aktif. Belum punya? Tim kami pandu pembuatannya lewat Coretax dalam hitungan menit.",
    icon: "tax",
  },
  {
    title: "Alamat Usaha",
    desc: "Alamat rumah atau tempat usaha — boleh alamat rumah sendiri. Tidak perlu gedung kantor mewah.",
    icon: "pin",
  },
];

export const PROCESS_STEPS = [
  {
    num: "01",
    title: "Bayar QRIS & Kirim 3 Dokumen",
    desc: "Scan QRIS resmi PusatPerizinan.com (NMID bisa dicek), lalu kirim bukti bayar + foto KTP, NPWP, dan alamat usaha via WhatsApp. Total waktu Anda: kurang dari 10 menit.",
    tag: "10 MENIT SELESAI",
  },
  {
    num: "02",
    title: "Akta Perseorangan Kami Susun",
    desc: "Tim GConsultant — payung hukum PusatPerizinan.com — menyusun Surat Pernyataan / Akta Pendirian PT Perseorangan Anda lengkap dengan pemetaan KBLI paling menguntungkan — Anda tidak mengerjakan apa pun.",
    tag: "DIURUS PAKAR",
  },
  {
    num: "03",
    title: "Kami Daftarkan ke OSS-RBA",
    desc: "Seluruh proses pendaftaran badan hukum ke sistem resmi pemerintah (OSS-RBA — Kemenkumham RI / BKPM) kami kerjakan penuh. Anda tinggal menunggu kabar baik.",
    tag: "JALUR RESMI",
  },
  {
    num: "04",
    title: "NIB & Sertifikat Pendaftaran Terbit",
    desc: "Dalam 1×24 jam sejak dokumen lengkap, NIB Anda terbit dan berfungsi sebagai akta pendirian + SK pengesahan badan hukum, disertai Sertifikat Pendaftaran Perseroan.",
    tag: "1×24 JAM",
  },
  {
    num: "05",
    title: "Serah Terima + Panduan Naik Kelas",
    desc: "Seluruh dokumen legal diserahkan lengkap plus akses akun OSS Anda — beserta panduan memakai status PT untuk buka rekening korporat, ikut tender, dan naikkan omzet.",
    tag: "SIAP PAKAI",
  },
];

export const PRICING_TIERS = [
  {
    id: "legalitas",
    name: "Paket Legalitas",
    subtitle: "PT Perseorangan Saja",
    price: "750.000",
    oldPrice: "2.000.000",
    tagline: "PT sah atas nama Anda — tanpa notaris, tanpa ribet",
    deliverables: [
      "NIB — Nomor Induk Berusaha via OSS-RBA",
      "Sertifikat Pendaftaran PT Perseorangan (jalur Kemenkumham)",
      "Akta Perseorangan / Surat Pernyataan Pendirian — disusun tim GConsultant",
      "Akun OSS aktif + pemetaan KBLI optimal",
      "Terbit 1×24 jam sejak dokumen & pembayaran lengkap",
      "Garansi proses ulang bila ditolak",
    ],
    featured: false,
    badge: "",
    ctaMsg:
      "Halo PusatPerizinan.com! Saya PILIH *PAKET 1 — LEGALITAS PT PERSEORANGAN Rp750.000 (harga khusus dari Rp2.000.000)*. Saya siap bayar via QRIS dan kirim KTP + NPWP + Alamat sekarang. Mohon diproses 1 hari ini juga!",
  },
  {
    id: "legalitas-website",
    name: "Paket Legalitas + Website",
    subtitle: "PT Sah + Etalase Digital",
    price: "1.500.000",
    oldPrice: "4.000.000",
    tagline: "Paling banyak dipilih — legalitas plus mesin kredibilitas online",
    deliverables: [
      "SEMUA isi Paket Legalitas (NIB, Sertifikat Pendaftaran, Akta Perseorangan)",
      "Website company profile profesional atas nama PT Anda",
      "Domain sendiri + hosting aktif 1 tahun",
      "Tombol WhatsApp langsung + katalog produk/jasa",
      "SEO dasar — nama PT Anda ditemukan di Google",
      "Email bisnis profesional @namaPT Anda",
      "Prioritas antrean penanganan",
      "Garansi proses ulang bila ditolak",
    ],
    featured: true,
    badge: "PALING LARIS",
    ctaMsg:
      "Halo PusatPerizinan.com! Saya PILIH *PAKET 2 — LEGALITAS + WEBSITE Rp1.500.000 (harga khusus dari Rp4.000.000)*. Saya siap bayar via QRIS dan kirim KTP + NPWP + Alamat sekarang. Mohon diproses 1 hari ini juga!",
  },
  {
    id: "pt-website-sistem",
    name: "Paket PT Website & Sistem Internal",
    subtitle: "PT Sah + Website + Sistem Internal Perusahaan",
    price: "3.000.000",
    oldPrice: "10.000.000",
    tagline: "Satu paket lengkap: legalitas, etalase online, dan sistem kelola perusahaan",
    deliverables: [
      "SEMUA isi Paket Legalitas (NIB, Sertifikat Pendaftaran, Akta Perseorangan)",
      "Website company profile profesional atas nama PT Anda",
      "Domain sendiri + hosting aktif 1 tahun",
      "SISTEM INTERNAL PERUSAHAAN: dashboard kelola karyawan, absensi, cuti, dan arsip dokumen",
      "Modul invoice/faktur otomatis berlogo PT + rekap keuangan sederhana",
      "Email bisnis profesional @namaPT Anda",
      "Training pemanfaatan sistem + pendampingan penuh 30 hari",
      "Garansi proses ulang bila ditolak",
    ],
    featured: false,
    badge: "PROMO DARI 10JT → 3JT",
    ctaMsg:
      "Halo PusatPerizinan.com! Saya PILIH *PAKET 3 — PT + WEBSITE + SISTEM INTERNAL PERUSAHAAN Rp3.000.000 (harga promo dari Rp10.000.000)*. Saya siap bayar via QRIS dan kirim KTP + NPWP + Alamat sekarang. Mohon diproses 1 hari ini juga!",
  },
  {
    id: "sultan-20x",
    name: "Paket Sultan 20X",
    subtitle: "Legalitas + Website + Branding + Tools Omzet 20X",
    price: "5.000.000",
    oldPrice: "13.500.000",
    tagline: "Investasi balik modal — omzet naik sampai 20 kali lipat",
    deliverables: [
      "SEMUA isi Paket Legalitas + Website (NIB, sertifikat, akta, website, domain)",
      "Company branding premium: logo, identitas visual, profil brand",
      "Setup & optimasi media sosial: Instagram, TikTok, Facebook",
      "ALL TOOLS OMZET 20X senilai Rp5.000.000: senjata lengkap pemasaran & penjualan",
      "Pendampingan strategi omzet 1-on-1 oleh tim ahli",
      "GARANSI OMZET: ikuti aturan kami — omzet belum naik? Pendampingan kami ULANG GRATIS sampai naik",
      "Slot terbatas: hanya untuk usaha yang serius naik kelas",
    ],
    featured: false,
    badge: "GARANSI OMZET",
    ctaMsg:
      "Halo PusatPerizinan.com! Saya PILIH *PAKET 4 — SULTAN 20X Rp5.000.000 (total nilai Rp13.500.000, ada garansi omzet)*. Saya serius naik kelas dan siap bayar via QRIS + kirim KTP + NPWP + Alamat sekarang!",
  },
];

/** Social proof feed — rotasi popup "baru saja mendaftar" */
export const LIVE_FEED = [
  { name: "Budi Santoso", city: "Bekasi", pkg: "Paket Legalitas + Website", mins: 2, initials: "BS" },
  { name: "Rizki Kurniawan", city: "Tangerang", pkg: "Paket Legalitas", mins: 5, initials: "RK" },
  { name: "Novi Ramadhan", city: "Padang", pkg: "Paket Legalitas + Website", mins: 6, initials: "NR" },
  { name: "Ferry Salim", city: "Balikpapan", pkg: "Paket Legalitas + Website", mins: 7, initials: "FS" },
  { name: "Melati Hakim", city: "Medan", pkg: "Paket Legalitas + Website", mins: 8, initials: "MH" },
  { name: "Ferry Setiawan", city: "Cirebon", pkg: "Paket Legalitas", mins: 10, initials: "FS" },
  { name: "Herman Salim", city: "Bandung", pkg: "Paket PT Website & Sistem Internal", mins: 12, initials: "HS" },
  { name: "Yusuf Gunawan", city: "Jakarta Barat", pkg: "Paket Sultan 20X", mins: 14, initials: "YG" },
  { name: "Indah Ramadhan", city: "Denpasar", pkg: "Paket Legalitas + Website", mins: 16, initials: "IR" },
  { name: "Nurul Kurniawan", city: "Jakarta Utara", pkg: "Paket Sultan 20X", mins: 18, initials: "NK" },
  { name: "Arif Wijayanto", city: "Tasikmalaya", pkg: "Paket Legalitas + Website", mins: 21, initials: "AW" },
  { name: "Indah Siregar", city: "Bandung", pkg: "Paket Legalitas", mins: 23, initials: "IS" },
  { name: "Puspita Simanjuntak", city: "Bandung", pkg: "Paket Legalitas + Website", mins: 25, initials: "PS" },
  { name: "Wulan Kurniawan", city: "Jakarta Timur", pkg: "Paket Sultan 20X", mins: 27, initials: "WK" },
  { name: "Fajar Kusuma", city: "Bogor", pkg: "Paket Legalitas", mins: 30, initials: "FK" },
  { name: "Rudi Nugroho", city: "Yogyakarta", pkg: "Paket Legalitas", mins: 31, initials: "RN" },
  { name: "Gilang Mahendra", city: "Depok", pkg: "Paket Sultan 20X", mins: 33, initials: "GM" },
  { name: "Mega Simanjuntak", city: "Banjarmasin", pkg: "Paket Sultan 20X", mins: 35, initials: "MS" },
  { name: "Firdaus Hartono", city: "Ciamis", pkg: "Paket Legalitas + Website", mins: 37, initials: "FH" },
  { name: "Kartika Tanjung", city: "Jakarta Barat", pkg: "Paket Legalitas", mins: 40, initials: "KT" },
  { name: "Laras Susanto", city: "Tasikmalaya", pkg: "Paket Legalitas + Website", mins: 41, initials: "LS" },
  { name: "Iwan Kusuma", city: "Cirebon", pkg: "Paket Legalitas + Website", mins: 43, initials: "IK" },
  { name: "Kartika Utami", city: "Banjarmasin", pkg: "Paket Legalitas + Website", mins: 45, initials: "KU" },
  { name: "Ratna Nugroho", city: "Bandung", pkg: "Paket Legalitas + Website", mins: 48, initials: "RN" },
  { name: "Siti Wibowo", city: "Ciamis", pkg: "Paket Legalitas + Website", mins: 50, initials: "SW" },
  { name: "Wulan Siregar", city: "Bandung", pkg: "Paket PT Website & Sistem Internal", mins: 53, initials: "WS" },
  { name: "Herman Cahyani", city: "Pekanbaru", pkg: "Paket PT Website & Sistem Internal", mins: 56, initials: "HC" },
  { name: "Sri Nugroho", city: "Jakarta Barat", pkg: "Paket Sultan 20X", mins: 58, initials: "SN" },
  { name: "Herman Firmansyah", city: "Pontianak", pkg: "Paket Sultan 20X", mins: 60, initials: "HF" },
  { name: "Andi Hartono", city: "Bogor", pkg: "Paket Legalitas", mins: 62, initials: "AH" },
  { name: "Citra Rahmawan", city: "Padang", pkg: "Paket Legalitas + Website", mins: 64, initials: "CR" },
  { name: "Taufik Setiawan", city: "Denpasar", pkg: "Paket Legalitas + Website", mins: 66, initials: "TS" },
  { name: "Ahmad Wibowo", city: "Sukabumi", pkg: "Paket Legalitas", mins: 67, initials: "AW" },
  { name: "Nurul Novitasari", city: "Manado", pkg: "Paket PT Website & Sistem Internal", mins: 69, initials: "NN" },
  { name: "Indah Kurniawan", city: "Balikpapan", pkg: "Paket PT Website & Sistem Internal", mins: 71, initials: "IK" },
  { name: "Reza Ramadhan", city: "Medan", pkg: "Paket Legalitas + Website", mins: 72, initials: "RR" },
  { name: "Rangga Mahendra", city: "Jakarta Selatan", pkg: "Paket Legalitas", mins: 73, initials: "RM" },
  { name: "Dedi Halim", city: "Depok", pkg: "Paket Legalitas + Website", mins: 74, initials: "DH" },
  { name: "Dimas Halim", city: "Tasikmalaya", pkg: "Paket PT Website & Sistem Internal", mins: 76, initials: "DH" },
  { name: "Ade Ardiansyah", city: "Surabaya", pkg: "Paket PT Website & Sistem Internal", mins: 79, initials: "AA" },
  { name: "Indah Firmansyah", city: "Solo", pkg: "Paket Legalitas + Website", mins: 81, initials: "IF" },
  { name: "Herman Kusuma", city: "Balikpapan", pkg: "Paket Legalitas", mins: 84, initials: "HK" },
  { name: "Muhammad Hakim", city: "Bogor", pkg: "Paket Legalitas + Website", mins: 86, initials: "MH" },
  { name: "Puspita Gunawan", city: "Tangerang Selatan", pkg: "Paket PT Website & Sistem Internal", mins: 87, initials: "PG" },
  { name: "Doni Pasaribu", city: "Surabaya", pkg: "Paket Legalitas + Website", mins: 89, initials: "DP" },
  { name: "Sari Halim", city: "Jakarta Timur", pkg: "Paket PT Website & Sistem Internal", mins: 92, initials: "SH" },
  { name: "Arif Rahmawan", city: "Pontianak", pkg: "Paket Legalitas", mins: 94, initials: "AR" },
  { name: "Sari Novitasari", city: "Makassar", pkg: "Paket Legalitas", mins: 96, initials: "SN" },
  { name: "Fitri Utami", city: "Surabaya", pkg: "Paket Legalitas + Website", mins: 98, initials: "FU" },
  { name: "Andi Puspitasari", city: "Bandung", pkg: "Paket Legalitas + Website", mins: 100, initials: "AP" },
];

export const TESTIMONIALS = [
  {
    quote:
      "Bayar QRIS pagi, kirim KTP dan NPWP siangnya — besoknya NIB dan Sertifikat Pendaftaran PT sudah di WhatsApp saya. Sekarang nama usaha saya pakai PT, klien korporat jauh lebih percaya.",
    name: "Dedi Kurniawan",
    role: "Owner PT Katering Nusantara — Tasikmalaya",
    initials: "DK",
    pkg: "Paket Legalitas",
  },
  {
    quote:
      "Awalnya saya kira buat PT harus ke notaris dan bayar jutaan. Ternyata lewat PusatPerizinan.com cukup 750rb, 1 hari jadi, tanpa keluar rumah. KTP, NPWP, alamat — segitu doang syaratnya.",
    name: "Ratna Sari",
    role: "Founder PT Fashion Brand — Bandung",
    initials: "RS",
    pkg: "Paket Legalitas + Website",
  },
  {
    quote:
      "Butuh badan hukum cepat untuk tender Senin. Hubungi PusatPerizinan.com Kamis, bayar QRIS Kamis juga — Jumat sore semua dokumen PT saya sudah sah. Presisi, cepat, tidak ada drama.",
    name: "Hendra Gunawan",
    role: "Direktur PT Konstruksi — Semarang",
    initials: "HG",
    pkg: "Paket Legalitas",
  },
  {
    quote:
      "Ambil Paket Sultan 20X karena penasaran garansinya. Website + branding + tools-nya dibawakan serius, omzet saya dari 30 juta ke 200 jutaan dalam 4 bulan. Ikuti aturan mereka, hasilnya nyata.",
    name: "Melinda Oktaviani",
    role: "Owner PT Beauty Indonesia — Jakarta",
    initials: "MO",
    pkg: "Paket Sultan 20X",
  },
  {
    quote:
      "Sebagai pemula saya bingung beda PT Perseorangan sama PT biasa. Konsultasi gratisnya dijelaskan santai pakai bahasa manusia. Akhirnya pilih PT Perseorangan — aset pribadi aman, biaya hemat 1,2 juta lebih.",
    name: "Yusuf Maulana",
    role: "Founder PT Digital Pekanbaru",
    initials: "YM",
    pkg: "Paket Legalitas",
  },
  {
    quote:
      "Yang bikin tenang: bayarnya cuma satu — QRIS resmi a.n. PusatPerizinan.com dengan NMID yang bisa diverifikasi, tanpa rekening pribadi. Ada kontrak, ada laporan progres. Terasa dilayani bank premium, bukan calo perizinan.",
    name: "Fitri Handayani",
    role: "Owner PT Salon & Spa — Yogyakarta",
    initials: "FH",
    pkg: "Paket Legalitas + Website",
  },
];

export const FAQS = [
  {
    q: "Apa itu PT Perseorangan (Perseroan Perseorangan)?",
    a: "PT Perseorangan adalah Perseroan Terbatas resmi dengan satu pemegang saham yang sekaligus jadi direksi — diakui Undang-Undang Cipta Kerja. NIB-nya berfungsi sekaligus sebagai akta pendirian dan SK pengesahan badan hukum. Artinya: Anda mendapat status PT penuh — tanggung jawab terbatas, aset pribadi terpisah — tanpa perlu akta notaris, tanpa mitra, tanpa modal ratusan juta.",
  },
  {
    q: "Benarkah bisa jadi dalam 1 hari?",
    a: "Benar. Karena tidak memakai akta notaris, seluruh proses berjalan di sistem OSS-RBA. Begitu Anda bayar via QRIS dan kirim 3 dokumen (KTP, NPWP, alamat usaha), tim kami menyusun akta perseorangan dan mendaftarkan hari itu juga — NIB dan Sertifikat Pendaftaran terbit dalam 1×24 jam sejak dokumen lengkap. Selama 15+ tahun tingkat keberhasilan kami 98%.",
  },
  {
    q: "Syaratnya apa saja? Apakah rumit?",
    a: "Hanya 3: KTP, NPWP, dan alamat usaha (boleh alamat rumah sendiri). Catatan penting: satu NIK KTP hanya boleh memiliki SATU PT Perseorangan, dan modal usahanya maksimal Rp5 miliar (untuk usaha mikro-kecil-menengah). Belum punya NPWP? Kami pandu pembuatannya gratis lewat Coretax.",
  },
  {
    q: "Apa saja yang saya terima di Paket Legalitas Rp750rb?",
    a: "Anda menerima: (1) NIB — Nomor Induk Berusaha via OSS-RBA yang sekaligus jadi akta pendirian dan SK pengesahan, (2) Sertifikat Pendaftaran PT Perseorangan dari jalur Kemenkumham, (3) Akta Perseorangan / Surat Pernyataan Pendirian yang disusun tim GConsultant sebagai payung hukum PusatPerizinan.com, plus akun OSS aktif dan pemetaan KBLI paling menguntungkan. Semua dokumen resmi, bisa dicek keabsahannya kapan pun.",
  },
  {
    q: "Apa bedanya dengan PT biasa lewat notaris?",
    a: "PT biasa butuh akta notaris (biaya jutaan rupiah), proses 5–10 hari kerja, dan kerumunan birokrasi tambahan. PT Perseorangan: tanpa notaris, mulai Rp750rb, terbit 1×24 jam, dengan proteksi aset pribadi yang sama. Untuk usaha satu pemilik mikro-kecil-menengah, PT Perseorangan adalah pilihan paling cerdas — hemat waktu, hemat biaya, status sama-sama PT.",
  },
  {
    q: "Bagaimana garansi omzet naik 20x lipat di Paket Sultan 20X?",
    a: "Paket ini menggabungkan legalitas + website + branding + media sosial + ALL TOOLS OMZET 20X senilai Rp5 juta plus pendampingan strategi 1-on-1. Aturannya jelas: Anda mengikuti roadmap dan aturan yang kami tetapkan. Selama aturan diikuti dan omzet belum naik, kami ULANGI pendampingan tanpa biaya tambahan sampai omzet Anda naik. Kami menang hanya jika Anda menang.",
  },
  {
    q: "Apa isi Sistem Internal Perusahaan di Paket PT Website & Sistem Internal Rp3 juta?",
    a: "Anda menerima sistem internal siap pakai untuk menjalankan PT Anda: dashboard kelola data karyawan, absensi dan cuti online, arsip dokumen legal, serta modul invoice/faktur berlogo PT dengan rekap keuangan sederhana. Kami pasang lengkap, sesuaikan dengan nama PT Anda, latih cara pakainya, dan dampingi penuh selama 30 hari. Paket ini juga mencakup PT Perseorangan sah 1 hari + website company profile + domain — nilai normal Rp10 juta, harga promo Rp3 juta.",
  },
  {
    q: "Bagaimana cara pembayarannya?",
    a: "Pembayaran HANYA via QRIS resmi atas nama merchant PUSATPERIZINAN.COM — NMID ID1026629416698, terdaftar di sistem QRIS nasional. Scan dengan GoPay, OVO, DANA, ShopeePay, LinkAja, atau m-banking apa pun. Kami TIDAK PERNAH memakai rekening pribadi, rekening perantara, atau transfer ke nama individu. Setelah bayar, kirim bukti + KTP, NPWP, dan alamat ke WhatsApp resmi kami — proses 1 hari langsung dimulai. Bila ada pihak meminta transfer ke rekening pribadi dengan mengatasnamakan kami, itu penipuan — laporkan segera.",
  },
  {
    q: "Apakah PusatPerizinan.com legal dan tepercaya?",
    a: "Ya. PusatPerizinan.com beroperasi di bawah payung hukum GConsultant — badan usaha resmi terdaftar di Kemenkumham RI (AHU-038293.AH.01.30.Tahun 2024) dengan sistem mutu tersertifikasi ISO 9001:2015. Kantor pusat di Kota Tasikmalaya dan kantor perwakilan di Jakarta Selatan. Seluruh proses dilakukan melalui jalur resmi pemerintah — tanpa jalan pintas ilegal.",
  },
  {
    q: "Apakah dokumen KTP dan NPWP saya aman?",
    a: "Sangat aman. Seluruh dokumen klien dikelola dalam sistem arsip digital dengan akses terbatas pada tim penanganan, sesuai standar mutu ISO 9001:2015 yang tersertifikasi, dan dihancurkan atas permintaan klien setelah proses selesai.",
  },
];
