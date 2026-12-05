import { createHmac, timingSafeEqual } from "crypto";

/** V12 — Auth sederhana dashboard admin.
 *  Password disimpan di env ADMIN_PASSWORD; cookie berisi HMAC-SHA256
 *  dari password (stabil antar-restart, tidak bisa dibalik).
 *  Untuk produksi skala besar ganti dengan NextAuth / session DB. */

export const ADMIN_COOKIE = "pp_admin";
const SECRET_SALT = "pusatperizinan-admin-v12";

function adminToken(password: string): string {
  return createHmac("sha256", SECRET_SALT).update(password).digest("hex");
}

export function expectedToken(): string {
  return adminToken(process.env.ADMIN_PASSWORD ?? "");
}

/** Bandingkan password input vs env (timing-safe). */
export function verifyPassword(input: string): boolean {
  const expected = process.env.ADMIN_PASSWORD ?? "";
  if (!expected || typeof input !== "string") return false;
  const a = Buffer.from(adminToken(input));
  const b = Buffer.from(expected === "" ? "" : adminToken(expected));
  return a.length === b.length && timingSafeEqual(a, b);
}

/** Cek cookie request sudah sah. */
export function isAuthed(req: Request): boolean {
  const expected = process.env.ADMIN_PASSWORD
    ? adminToken(process.env.ADMIN_PASSWORD)
    : null;
  if (!expected) return false;
  const cookie = req.headers.get("cookie") ?? "";
  const match = cookie.match(new RegExp(`${ADMIN_COOKIE}=([a-f0-9]{64})`));
  if (!match) return false;
  const a = Buffer.from(match[1]);
  const b = Buffer.from(expected);
  return a.length === b.length && timingSafeEqual(a, b);
}

export function unauthorized() {
  return Response.json({ error: "Tidak sah — login dulu." }, { status: 401 });
}
