import { NextResponse } from "next/server";
import { db } from "@/lib/db";
export async function PUT(req: Request, { params }: { params: { id: string } }) {
  try {
    const b = await req.json(); const data: any = {};
    if (typeof b.label === "string") { if (b.label.trim().length < 2) throw new Error("Name is too short."); data.label = b.label.trim(); }
    if (typeof b.active === "boolean") data.active = b.active;
    if (typeof b.sortOrder === "number") data.sortOrder = b.sortOrder;
    return NextResponse.json(await db.category.update({ where: { id: Number(params.id) }, data }));
  } catch (e: any) { return NextResponse.json({ error: e.message || "Could not save." }, { status: 400 }); }
}
export async function DELETE(_: Request, { params }: { params: { id: string } }) {
  const c = await db.category.findUnique({ where: { id: Number(params.id) } });
  if (!c) return NextResponse.json({ ok: true });
  const n = await db.product.count({ where: { category: c.slug } });
  if (n > 0) return NextResponse.json({ error: `This category has ${n} product(s). Move or delete them first, or just switch the category off.` }, { status: 400 });
  await db.category.delete({ where: { id: c.id } });
  return NextResponse.json({ ok: true });
}
