import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { toData } from "@/lib/product";
import { shape } from "@/lib/utils";
import { getCategories } from "@/lib/categories";
export async function PUT(req: Request, { params }: { params: { id: string } }) {
  try {
    const body = await req.json();
    const data = body.__partial ? (delete body.__partial, body) : toData(body, (await getCategories()).map((c) => c.slug));
    return NextResponse.json(shape(await db.product.update({ where: { id: Number(params.id) }, data })));
  } catch (e: any) { return NextResponse.json({ error: e.message || "Could not save." }, { status: 400 }); }
}
export async function DELETE(_: Request, { params }: { params: { id: string } }) {
  await db.product.delete({ where: { id: Number(params.id) } }).catch(() => null);
  return NextResponse.json({ ok: true });
}
