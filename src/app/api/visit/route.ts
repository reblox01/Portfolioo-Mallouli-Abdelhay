import { NextResponse } from "next/server";
import { getDb } from "@/lib/db";

/** Lightweight visitor counter for the dashboard. No personal data stored. */
export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as
    | { path?: string; locale?: string }
    | null;
  const db = getDb();
  if (db && body?.path) {
    await db.visitor.create({
      data: { path: String(body.path).slice(0, 200), locale: body.locale ?? "en" },
    }).catch(() => undefined);
  }
  return NextResponse.json({ ok: true });
}
