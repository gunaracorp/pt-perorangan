import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { ADMIN_COOKIE } from "@/lib/admin-auth";

/** POST /api/admin/logout — hapus cookie admin. */
export async function POST() {
  const store = await cookies();
  store.set({ name: ADMIN_COOKIE, value: "", path: "/", maxAge: 0 });
  return NextResponse.json({ ok: true });
}
