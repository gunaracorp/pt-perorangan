import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { ADMIN_COOKIE, expectedToken, verifyPassword } from "@/lib/admin-auth";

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
  if (!verifyPassword(password)) {
    return NextResponse.json(
      { error: "Password salah. Cek ADMIN_PASSWORD di .env." },
      { status: 401 },
    );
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
