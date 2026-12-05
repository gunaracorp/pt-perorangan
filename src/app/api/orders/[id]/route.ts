import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { isAuthed, unauthorized } from "@/lib/admin-auth";
import { isOrderStatus } from "@/lib/order-status";

/** PATCH /api/orders/[id] — auth. Ubah status order. */
export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  if (!isAuthed(req)) return unauthorized();

  const { id } = await params;
  const body = (await req.json().catch(() => null)) as { status?: string } | null;
  if (!body || !isOrderStatus(body.status)) {
    return NextResponse.json({ error: "status tidak valid." }, { status: 400 });
  }

  try {
    const order = await db.order.update({
      where: { id },
      data: { status: body.status },
    });
    return NextResponse.json({ ok: true, order });
  } catch {
    return NextResponse.json({ error: "Order tidak ditemukan." }, { status: 404 });
  }
}

/** DELETE /api/orders/[id] — auth. Hapus order (mis. data demo/uji). */
export async function DELETE(
  req: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  if (!isAuthed(req)) return unauthorized();
  const { id } = await params;
  try {
    await db.order.delete({ where: { id } });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Order tidak ditemukan." }, { status: 404 });
  }
}
