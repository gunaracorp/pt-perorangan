"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  Clock,
  Inbox,
  Loader2,
  LogOut,
  MessageCircle,
  RefreshCw,
  Search,
  ShieldCheck,
  Trash2,
  TrendingUp,
  Users,
  Wallet,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  ORDER_STATUSES,
  STATUS_META,
  formatRupiahFull,
  formatRupiahShort,
  timeAgo,
  type OrderStatus,
} from "@/lib/order-status";

type Order = {
  id: string;
  name: string;
  phone: string;
  pkgId: string;
  pkgName: string;
  pkgPrice: number;
  biz: string;
  note: string | null;
  status: OrderStatus;
  source: string;
  createdAt: string;
  updatedAt: string;
};

type Stats = {
  total: number;
  today: number;
  baru: number;
  revenue: number;
  byStatus: Record<string, number>;
  byPkg: { pkgId: string; pkgName: string; count: number; price: number }[];
};

const POLL_MS = 10_000;

function waHref(phone: string): string {
  let digits = phone.replace(/\D/g, "");
  if (digits.startsWith("0")) digits = `62${digits.slice(1)}`;
  else if (digits.startsWith("8")) digits = `62${digits}`;
  return `https://wa.me/${digits}`;
}

export default function AdminPage() {
  const [phase, setPhase] = useState<"cek" | "login" | "siap">("cek");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [loginBusy, setLoginBusy] = useState(false);

  const [orders, setOrders] = useState<Order[]>([]);
  const [stats, setStats] = useState<Stats | null>(null);
  const [updatedAt, setUpdatedAt] = useState<Date | null>(null);
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("semua");
  const [busyId, setBusyId] = useState<string | null>(null);
  const pollRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const load = useCallback(async () => {
    try {
      const res = await fetch("/api/orders", { cache: "no-store" });
      if (res.status === 401) {
        setPhase("login");
        return;
      }
      const data = (await res.json()) as { orders: Order[]; stats: Stats };
      setOrders(data.orders);
      setStats(data.stats);
      setUpdatedAt(new Date());
      setPhase("siap");
    } catch {
      // jaringan gagal — coba lagi di tick berikutnya
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  // Polling real-time setiap 10 detik
  useEffect(() => {
    if (phase !== "siap") return;
    pollRef.current = setInterval(load, POLL_MS);
    return () => {
      if (pollRef.current) clearInterval(pollRef.current);
    };
  }, [phase, load]);

  const login = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginBusy(true);
    setLoginError("");
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      if (!res.ok) {
        const data = (await res.json()) as { error?: string };
        setLoginError(data.error ?? "Login gagal.");
        return;
      }
      setPassword("");
      await load();
    } finally {
      setLoginBusy(false);
    }
  };

  const logout = async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    setOrders([]);
    setStats(null);
    setPhase("login");
  };

  const changeStatus = async (id: string, status: string) => {
    setBusyId(id);
    try {
      await fetch(`/api/orders/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      await load();
    } finally {
      setBusyId(null);
    }
  };

  const removeOrder = async (id: string, name: string) => {
    if (!window.confirm(`Hapus order dari ${name}? Tindakan ini permanen.`)) return;
    setBusyId(id);
    try {
      await fetch(`/api/orders/${id}`, { method: "DELETE" });
      await load();
    } finally {
      setBusyId(null);
    }
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return orders.filter((o) => {
      const matchQ =
        !q ||
        [o.name, o.phone, o.pkgName, o.biz, o.note ?? ""]
          .join(" ")
          .toLowerCase()
          .includes(q);
      const matchS = statusFilter === "semua" || o.status === statusFilter;
      return matchQ && matchS;
    });
  }, [orders, query, statusFilter]);

  /* ============================ LOGIN ============================ */
  if (phase === "cek") {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#0E0A24]">
        <Loader2 className="h-8 w-8 animate-spin text-[#D4AF37]" />
      </main>
    );
  }

  if (phase === "login") {
    return (
      <main className="flex min-h-screen items-center justify-center bg-gradient-to-br from-[#0E0A24] via-[#170F33] to-[#0E0A24] px-4">
        <form
          onSubmit={login}
          className="w-full max-w-sm rounded-3xl border border-[#D4AF37]/25 bg-[#1D1240]/80 p-8 shadow-[0_0_60px_rgba(124,58,237,0.25)] backdrop-blur"
        >
          <div className="mb-6 text-center">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#2A1758]">
              <ShieldCheck className="h-7 w-7 text-[#D4AF37]" />
            </div>
            <h1 className="text-xl font-bold text-white">Dashboard Admin</h1>
            <p className="mt-1 text-xs text-[#B9A7E8]">
              PusatPerizinan.com — order real-time V12
            </p>
          </div>
          <Input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password admin (ADMIN_PASSWORD di .env)"
            className="border-[#D4AF37]/30 bg-[#170F33]/80 text-white placeholder:text-[#B9A7E8]/40 focus-visible:ring-[#D4AF37]/40"
            autoFocus
          />
          {loginError && (
            <p className="mt-3 text-center text-xs text-red-300">{loginError}</p>
          )}
          <Button
            type="submit"
            disabled={loginBusy || !password}
            className="mt-5 w-full bg-gradient-to-r from-[#F5D67B] to-[#D4AF37] font-bold text-[#1D1240] hover:opacity-90"
          >
            {loginBusy ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              "Masuk Dashboard"
            )}
          </Button>
          <p className="mt-4 text-center text-[10px] leading-relaxed text-[#B9A7E8]/50">
            Sesudah login, tab boleh dibiarkan terbuka — data order akan
            menyegarkan sendiri setiap 10 detik.
          </p>
        </form>
      </main>
    );
  }

  /* =========================== DASHBOARD =========================== */
  const maxPkg = Math.max(1, ...(stats?.byPkg.map((p) => p.count) ?? [1]));

  return (
    <main className="min-h-screen bg-gradient-to-br from-[#0E0A24] via-[#170F33] to-[#0E0A24] px-4 py-8 md:px-8">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <header className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-3">
              <ShieldCheck className="h-8 w-8 text-[#D4AF37]" />
              <h1 className="text-2xl font-bold text-white">
                Dashboard Order <span className="text-[#D4AF37]">V12</span>
              </h1>
            </div>
            <p className="mt-1 pl-11 text-xs text-[#B9A7E8]">
              PusatPerizinan.com — lead dari formulir pendaftaran landing page
            </p>
          </div>
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1.5 text-[11px] font-semibold text-emerald-300">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              LIVE
              {updatedAt && (
                <span className="font-normal text-emerald-200/60">
                  {timeAgo(updatedAt)}
                </span>
              )}
            </span>
            <Button
              variant="outline"
              size="sm"
              onClick={load}
              className="border-[#D4AF37]/40 bg-transparent text-[#F5D67B] hover:bg-[#D4AF37]/10 hover:text-[#F5D67B]"
            >
              <RefreshCw className="h-4 w-4" />
              Muat ulang
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={logout}
              className="border-red-400/30 bg-transparent text-red-300 hover:bg-red-400/10 hover:text-red-300"
            >
              <LogOut className="h-4 w-4" />
              Keluar
            </Button>
          </div>
        </header>

        {/* Kartu statistik */}
        <section className="mb-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
          <StatCard icon={Users} label="Total Order" value={String(stats?.total ?? 0)} sub="sejak landing aktif" />
          <StatCard icon={Clock} label="Hari Ini" value={String(stats?.today ?? 0)} sub="order masuk sejak pukul 00.00" />
          <StatCard icon={Inbox} label="Belum Dihubungi" value={String(stats?.baru ?? 0)} sub="status masih Baru" highlight={!!stats?.baru} />
          <StatCard
            icon={Wallet}
            label="Estimasi Revenue"
            value={formatRupiahShort(stats?.revenue ?? 0)}
            sub={stats ? formatRupiahFull(stats.revenue) : "—"}
          />
        </section>

        {/* Breakdown paket + status */}
        <section className="mb-6 grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-[#D4AF37]/20 bg-[#1D1240]/60 p-5">
            <h2 className="mb-4 flex items-center gap-2 text-sm font-bold tracking-wide text-[#F5D67B]">
              <TrendingUp className="h-4 w-4" /> ORDER PER PAKET
            </h2>
            <div className="space-y-3">
              {stats?.byPkg.length ? (
                stats.byPkg.map((p) => (
                  <div key={p.pkgId}>
                    <div className="mb-1 flex justify-between text-xs">
                      <span className="text-[#E9D5FF]">{p.pkgName}</span>
                      <span className="font-bold text-[#F5D67B]">
                        {p.count} · {formatRupiahShort(p.count * p.price)}
                      </span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-white/5">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-[#D4AF37] to-[#F5D67B] transition-all duration-700"
                        style={{ width: `${(p.count / maxPkg) * 100}%` }}
                      />
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-xs text-[#B9A7E8]/60">Belum ada data paket.</p>
              )}
            </div>
          </div>
          <div className="rounded-2xl border border-[#D4AF37]/20 bg-[#1D1240]/60 p-5">
            <h2 className="mb-4 flex items-center gap-2 text-sm font-bold tracking-wide text-[#F5D67B]">
              <ShieldCheck className="h-4 w-4" /> STATUS ALUR KERJA
            </h2>
            <div className="flex flex-wrap gap-2">
              {ORDER_STATUSES.map((s) => {
                const meta = STATUS_META[s];
                const count = stats?.byStatus[s] ?? 0;
                return (
                  <span
                    key={s}
                    className="rounded-full border px-3 py-1.5 text-xs font-semibold"
                    style={{ color: meta.color, background: meta.bg, borderColor: meta.border }}
                  >
                    {meta.label} · {count}
                  </span>
                );
              })}
            </div>
            <p className="mt-4 text-[11px] leading-relaxed text-[#B9A7E8]/60">
              Alur kerja tim: Baru → Dihubungi → Sudah Bayar → Diproses → Selesai.
              Estimasi revenue menghitung semua order kecuali yang Batal.
            </p>
          </div>
        </section>

        {/* Filter */}
        <section className="mb-4 flex flex-wrap items-center gap-3">
          <div className="relative flex-1 min-w-[220px]">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#B9A7E8]/50" />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari nama, nomor WA, paket, bidang usaha…"
              className="border-[#D4AF37]/25 bg-[#1D1240]/60 pl-9 text-white placeholder:text-[#B9A7E8]/40"
            />
          </div>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-[180px] border-[#D4AF37]/25 bg-[#1D1240]/60 text-white">
              <SelectValue placeholder="Semua status" />
            </SelectTrigger>
            <SelectContent className="border-[#D4AF37]/30 bg-[#1D1240] text-white">
              <SelectItem value="semua">Semua status</SelectItem>
              {ORDER_STATUSES.map((s) => (
                <SelectItem key={s} value={s}>
                  {STATUS_META[s].label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </section>

        {/* Tabel order */}
        <section className="overflow-hidden rounded-2xl border border-[#D4AF37]/20 bg-[#1D1240]/60">
          <Table>
            <TableHeader>
              <TableRow className="border-[#D4AF37]/15 hover:bg-transparent">
                <TableHead className="text-[#B9A7E8]">Waktu</TableHead>
                <TableHead className="text-[#B9A7E8]">Pendaftar</TableHead>
                <TableHead className="text-[#B9A7E8]">Paket</TableHead>
                <TableHead className="hidden text-[#B9A7E8] md:table-cell">Bidang</TableHead>
                <TableHead className="hidden text-[#B9A7E8] lg:table-cell">Catatan</TableHead>
                <TableHead className="text-[#B9A7E8]">Status</TableHead>
                <TableHead className="text-right text-[#B9A7E8]">Aksi</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={7} className="py-12 text-center">
                    <Inbox className="mx-auto mb-3 h-10 w-10 text-[#B9A7E8]/30" />
                    <p className="text-sm text-[#B9A7E8]">
                      {orders.length === 0
                        ? "Belum ada order — pendaftar dari formulir landing akan muncul di sini secara otomatis."
                        : "Tidak ada yang cocok dengan filter."}
                    </p>
                  </TableCell>
                </TableRow>
              ) : (
                filtered.map((o) => {
                  const meta = STATUS_META[o.status] ?? STATUS_META.BARU;
                  const isNew = o.status === "BARU";
                  return (
                    <TableRow
                      key={o.id}
                      className={`border-[#D4AF37]/10 ${isNew ? "bg-[#D4AF37]/[0.04]" : ""}`}
                    >
                      <TableCell className="whitespace-nowrap text-xs text-[#B9A7E8]">
                        {isNew && (
                          <span className="mr-1.5 inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-[#F5D67B] align-middle" />
                        )}
                        {timeAgo(o.createdAt)}
                      </TableCell>
                      <TableCell>
                        <p className="text-sm font-semibold text-white">{o.name}</p>
                        <a
                          href={waHref(o.phone)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs text-[#7DD3FC] hover:underline"
                        >
                          {o.phone}
                        </a>
                      </TableCell>
                      <TableCell>
                        <p className="text-sm text-[#E9D5FF]">{o.pkgName}</p>
                        <p className="text-xs font-bold text-[#F5D67B]">
                          {formatRupiahShort(o.pkgPrice)}
                        </p>
                      </TableCell>
                      <TableCell className="hidden text-sm text-[#B9A7E8] md:table-cell">
                        {o.biz}
                      </TableCell>
                      <TableCell className="hidden max-w-[200px] truncate text-xs text-[#B9A7E8]/70 lg:table-cell" title={o.note ?? ""}>
                        {o.note || "—"}
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Select
                            value={o.status}
                            onValueChange={(v) => changeStatus(o.id, v)}
                            disabled={busyId === o.id}
                          >
                            <SelectTrigger
                              className="h-8 w-[140px] rounded-full text-xs font-semibold"
                              style={{ color: meta.color, background: meta.bg, borderColor: meta.border }}
                            >
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent className="border-[#D4AF37]/30 bg-[#1D1240] text-white">
                              {ORDER_STATUSES.map((s) => (
                                <SelectItem key={s} value={s}>
                                  {STATUS_META[s].label}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          {busyId === o.id && (
                            <Loader2 className="h-3.5 w-3.5 animate-spin text-[#D4AF37]" />
                          )}
                        </div>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-1">
                          <a
                            href={waHref(o.phone)}
                            target="_blank"
                            rel="noopener noreferrer"
                            title="Chat WhatsApp pendaftar"
                            className="rounded-lg p-2 text-emerald-300 transition-colors hover:bg-emerald-400/10"
                          >
                            <MessageCircle className="h-4 w-4" />
                          </a>
                          <button
                            onClick={() => removeOrder(o.id, o.name)}
                            title="Hapus order"
                            className="rounded-lg p-2 text-red-300/70 transition-colors hover:bg-red-400/10 hover:text-red-300"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </TableCell>
                    </TableRow>
                  );
                })
              )}
            </TableBody>
          </Table>
        </section>

        <p className="mt-6 text-center text-[11px] text-[#B9A7E8]/50">
          Data tersimpan di PostgreSQL via Prisma · halaman ini noindex · akses diproteksi
          password ADMIN_PASSWORD
        </p>
      </div>
    </main>
  );
}

function StatCard({
  icon: Icon,
  label,
  value,
  sub,
  highlight,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
  sub: string;
  highlight?: boolean;
}) {
  return (
    <div
      className={`rounded-2xl border p-5 backdrop-blur transition-colors ${
        highlight
          ? "border-[#F5D67B]/50 bg-[#D4AF37]/10 shadow-[0_0_30px_rgba(212,175,55,0.15)]"
          : "border-[#D4AF37]/20 bg-[#1D1240]/60"
      }`}
    >
      <div className="mb-3 flex items-center gap-2">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#2A1758]">
          <Icon className="h-4 w-4 text-[#D4AF37]" />
        </div>
        <span className="text-xs font-semibold tracking-wide text-[#B9A7E8]">{label}</span>
      </div>
      <p className="text-2xl font-extrabold text-white">{value}</p>
      <p className="mt-1 text-[11px] text-[#B9A7E8]/60">{sub}</p>
    </div>
  );
}
