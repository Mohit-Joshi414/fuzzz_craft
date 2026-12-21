import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { toData } from "@/lib/product";
import { shape, slugify } from "@/lib/utils";
import { getCategories } from "@/lib/categories";
export const dynamic = "force-dynamic";
export async function GET() {
  return NextResponse.json((await db.product.findMany({ orderBy: { createdAt: "desc" } })).map(shape));
}
export async function POST(req: Request) {
  try {
    const data = toData(await req.json(), (await getCategories()).map((c) => c.slug));
    let slug = slugify(data.name);
    if (await db.product.findUnique({ where: { slug } })) slug += "-" + Date.now().toString(36);
    return NextResponse.json(shape(await db.product.create({ data: { ...data, slug } })));
  } catch (e: any) { return NextResponse.json({ error: e.message || "Could not save." }, { status: 400 }); }
}
