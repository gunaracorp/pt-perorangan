import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { isAuthed, unauthorized } from "@/lib/admin-auth";
import { PRICING_TIERS } from "@/lib/landing-constants";

export const dynamic = "force-dynamic";

/** Rate limiter sederhana in-memory (per instance serverless).
 *  Mencegah spam lead meniban database SQLite. 5 POST per IP per 10 menit. */
const RATE_WINDOW_MS = 10 * 60_000;
const RATE_LIMIT = 5;
const RATE = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const hits = (RATE.get(ip) ?? []).filter((t) => now - t < RATE_WINDOW_MS);
  if (hits.length >= RATE_LIMIT) {
    RATE.set(ip, hits);
    return true;
  }
  hits.push(now);
  RATE.set(ip, hits);
  // housekeeping: buang IP yang sudah kosong agar map tidak tumbuh tanpa batas
  if (RATE.size > 5000) {
    for (const [k, v] of RATE) {
      if (v.every((t) => now - t >= RATE_WINDOW_MS)) RATE.delete(k);
    }
  }
  return false;
}

function clientIp(req: Request): string {
  const fwd = req.headers.get("x-forwarded-for");
  return fwd ? fwd.split(",")[0].trim() : "unknown";
}

type Stats = {
  total: number;
  today: number;
  baru: number;
  revenue: number;
  byStatus: Record<string, number>;
  byPkg: { pkgId: string; pkgName: string; count: number; price: number }[];
};

function computeStats(
  orders: {
    pkgId: string;
    pkgName: string;
    pkgPrice: number;
    status: string;
    createdAt: Date;
  }[],
): Stats {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const byStatus: Record<string, number> = {};
  const pkgMap = new Map<string, { pkgName: string; count: number; price: number }>();
  let revenue = 0;

  for (const o of orders) {
    byStatus[o.status] = (byStatus[o.status] ?? 0) + 1;
    if (o.status !== "BATAL") revenue += o.pkgPrice;
    const entry = pkgMap.get(o.pkgId) ?? { pkgName: o.pkgName, count: 0, price: o.pkgPrice };
    entry.count += 1;
    pkgMap.set(o.pkgId, entry);
  }

  return {
    total: orders.length,
    today: orders.filter((o) => o.createdAt >= today).length,
    baru: orders.filter((o) => o.status === "BARU").length,
    revenue,
    byStatus,
    byPkg: [...pkgMap.entries()].map(([pkgId, v]) => ({ pkgId, ...v })),
  };
}

/** GET /api/orders — butuh auth admin. Mengembalikan order terbaru + statistik. */
export async function GET(req: Request) {
  if (!isAuthed(req)) return unauthorized();

  const orders = await db.order.findMany({
    orderBy: { createdAt: "desc" },
    take: 500,
  });

  return NextResponse.json({ orders, stats: computeStats(orders) });
}

/** POST /api/orders — PUBLIK. Dipakai formulir pendaftaran landing page.
 *  Server yang menentukan pkgName & pkgPrice dari PRICING_TIERS (sumber kebenaran). */
export async function POST(req: Request) {
  if (isRateLimited(clientIp(req))) {
    return NextResponse.json(
      { error: "Terlalu banyak permintaan. Coba lagi nanti." },
      { status: 429 },
    );
  }

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Body tidak valid." }, { status: 400 });
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const phone = typeof body.phone === "string" ? body.phone.trim() : "";
  const pkgId = typeof body.pkgId === "string" ? body.pkgId : "";
  const biz = typeof body.biz === "string" ? body.biz.trim() : "";
  const note = typeof body.note === "string" ? body.note.trim().slice(0, 500) : "";
  const source = typeof body.source === "string" ? body.source.trim() : "landing";

  if (name.length < 2) {
    return NextResponse.json({ error: "Nama wajib diisi." }, { status: 400 });
  }
  if (!/^[0-9+\-\s()]{9,17}$/.test(phone)) {
    return NextResponse.json({ error: "Nomor WhatsApp tidak valid." }, { status: 400 });
  }
  const tier = PRICING_TIERS.find((t) => t.id === pkgId);
  if (!tier) {
    return NextResponse.json({ error: "Paket tidak dikenal." }, { status: 400 });
  }
  if (!biz) {
    return NextResponse.json({ error: "Bidang usaha wajib diisi." }, { status: 400 });
  }

  const order = await db.order.create({
    data: {
      name: name.slice(0, 100),
      phone,
      pkgId: tier.id,
      pkgName: tier.name,
      pkgPrice: Number(tier.price.replace(/\./g, "")), // "750.000" -> 750000
      biz: biz.slice(0, 100),
      note: note || null,
      status: "BARU",
      source: source.slice(0, 40),
    },
  });

  return NextResponse.json({ ok: true, id: order.id }, { status: 201 });
}
