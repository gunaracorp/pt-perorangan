import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { ADMIN_COOKIE, expectedToken, verifyPassword } from "@/lib/admin-auth";

/** Throttle login sederhana in-memory: maks 5 percobaan gagal per IP per 15 menit. */
const WINDOW_MS = 15 * 60_000;
const MAX_TRIES = 5;
const tries = new Map<string, number[]>();

function isThrottled(ip: string): boolean {
  const now = Date.now();
  const arr = (tries.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  tries.set(ip, arr);
  return arr.length >= MAX_TRIES;
}

function recordFail(ip: string) {
  const now = Date.now();
  const arr = (tries.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  arr.push(now);
  tries.set(ip, arr);
}

function clientIp(req: Request): string {
  const fwd = req.headers.get("x-forwarded-for");
  return fwd ? fwd.split(",")[0].trim() : "unknown";
}

/** POST /api/admin/login — body: { password } → set cookie admin. */
export async function POST(req: Request) {
  let body: { password?: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Body tidak valid." }, { status: 400 });
  }

  const password = (body.password ?? "").trim();
  if (!password) {
    return NextResponse.json({ error: "Password wajib diisi." }, { status: 400 });
  }

  const ip = clientIp(req);
  if (isThrottled(ip)) {
    return NextResponse.json(
      { error: "Terlalu banyak percobaan. Coba lagi dalam 15 menit." },
      { status: 429 },
    );
  }

  if (!verifyPassword(password)) {
    recordFail(ip);
    // FIX: jangan bocorkan nama env var ke respons publik
    return NextResponse.json({ error: "Password salah." }, { status: 401 });
  }

  const store = await cookies();
  store.set({
    name: ADMIN_COOKIE,
    value: expectedToken(),
    httpOnly: true,
    sameSite: "strict",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 12, // 12 jam
  });

  return NextResponse.json({ ok: true });
}
