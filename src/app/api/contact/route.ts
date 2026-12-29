import { NextResponse } from "next/server";
import { getDb } from "@/lib/db";

/**
 * Contact form endpoint. Stores the message in the admin inbox.
 * Without a database it returns 503 so the form can point visitors to email.
 */
export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as
    | { name?: string; email?: string; message?: string }
    | null;
  const name = body?.name?.trim() ?? "";
  const email = body?.email?.trim() ?? "";
  const message = body?.message?.trim() ?? "";
  if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || message.length < 5) {
    return NextResponse.json({ error: "Invalid name, email or message." }, { status: 400 });
  }
  const db = getDb();
  if (!db) {
    return NextResponse.json(
      { error: "Inbox not configured yet. Please email directly." },
      { status: 503 },
    );
  }
  await db.contactMessage.create({ data: { name, email, message } });
  return NextResponse.json({ ok: true });
}
