import { NextResponse } from "next/server";
import { db } from "@/lib/db";
export const dynamic = "force-dynamic";
export async function GET() { return NextResponse.json(await db.enquiry.findMany({ orderBy: { createdAt: "desc" } })); }
export async function DELETE(req: Request) {
  const { id } = await req.json();
  await db.enquiry.delete({ where: { id } }).catch(() => null);
  return NextResponse.json({ ok: true });
}
