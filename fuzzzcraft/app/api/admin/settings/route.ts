import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { SETTING_DEFAULTS } from "@/lib/settings";
export async function PUT(req: Request) {
  const b = await req.json();
  for (const k of Object.keys(SETTING_DEFAULTS)) {
    if (typeof b[k] === "string") await db.setting.upsert({ where: { key: k }, update: { value: b[k] }, create: { key: k, value: b[k] } });
  }
  return NextResponse.json({ ok: true });
}
