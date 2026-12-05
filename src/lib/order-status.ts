/** V12 — Definisi status order, dipakai API + dashboard admin + badge.
 *  Urutan array = urutan alur kerja harian tim GConsultant. */

export type OrderStatus =
  | "BARU"
  | "DIHUBUNGI"
  | "SUDAH_BAYAR"
  | "DIPROSES"
  | "SELESAI"
  | "BATAL";

export const ORDER_STATUSES: OrderStatus[] = [
  "BARU",
  "DIHUBUNGI",
  "SUDAH_BAYAR",
  "DIPROSES",
  "SELESAI",
  "BATAL",
];

export const STATUS_META: Record<
  OrderStatus,
  { label: string; desc: string; color: string; bg: string; border: string }
> = {
  BARU: {
    label: "Baru",
    desc: "Lead masuk — belum dihubungi",
    color: "#F5D67B",
    bg: "rgba(212,175,55,0.12)",
    border: "rgba(212,175,55,0.45)",
  },
  DIHUBUNGI: {
    label: "Dihubungi",
    desc: "Sudah dikontak via WhatsApp",
    color: "#7DD3FC",
    bg: "rgba(125,211,252,0.10)",
    border: "rgba(125,211,252,0.40)",
  },
  SUDAH_BAYAR: {
    label: "Sudah Bayar",
    desc: "QRIS terverifikasi, dokumen lengkap",
    color: "#86EFAC",
    bg: "rgba(134,239,172,0.10)",
    border: "rgba(134,239,172,0.40)",
  },
  DIPROSES: {
    label: "Diproses",
    desc: "Akta disusun / pendaftaran OSS-RBA berjalan",
    color: "#FCD34D",
    bg: "rgba(252,211,77,0.10)",
    border: "rgba(252,211,77,0.40)",
  },
  SELESAI: {
    label: "Selesai",
    desc: "NIB & sertifikat sudah diserahkan",
    color: "#6EE7B7",
    bg: "rgba(110,231,183,0.14)",
    border: "rgba(110,231,183,0.50)",
  },
  BATAL: {
    label: "Batal",
    desc: "Order dibatalkan / tidak lanjut",
    color: "#FCA5A5",
    bg: "rgba(252,165,165,0.10)",
    border: "rgba(252,165,165,0.40)",
  },
};

export function isOrderStatus(v: unknown): v is OrderStatus {
  return typeof v === "string" && (ORDER_STATUSES as string[]).includes(v);
}

/** Format angka rupiah ringkas: 1500000 -> "Rp1,5jt", 750000 -> "Rp750rb" */
export function formatRupiahShort(n: number): string {
  if (n >= 1_000_000) {
    const jt = n / 1_000_000;
    const s = jt % 1 === 0 ? String(jt) : jt.toFixed(1).replace(".", ",");
    return `Rp${s}jt`;
  }
  return `Rp${n / 1000}rb`;
}

export function formatRupiahFull(n: number): string {
  return "Rp" + n.toLocaleString("id-ID");
}

/** "2 mnt lalu" / "3 jam lalu" / "Kemarin 14:05" / "05/12 14:05" */
export function timeAgo(date: Date | string): string {
  const d = typeof date === "string" ? new Date(date) : date;
  const diff = Date.now() - d.getTime();
  const m = Math.floor(diff / 60000);
  if (m < 1) return "baru saja";
  if (m < 60) return `${m} mnt lalu`;
  const h = Math.floor(m / 60);
  if (h < 24) return `${h} jam lalu`;
  const day = d.toLocaleDateString("id-ID", { day: "2-digit", month: "2-digit" });
  const time = d.toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" });
  return `${day} ${time}`;
}
