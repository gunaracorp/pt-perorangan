import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    ok: true,
    service: "pt-perorangan-api",
    endpoints: ["/api/orders (POST publik, GET admin)"],
    time: new Date().toISOString(),
  });
}
