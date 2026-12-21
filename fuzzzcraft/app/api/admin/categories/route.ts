import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getCategories } from "@/lib/categories";
import { slugify } from "@/lib/utils";
export const dynamic = "force-dynamic";
export async function GET() {
  const cats = await getCategories(false);
  const counts = await db.product.groupBy({ by: ["category"], _count: { _all: true } });
  const m = Object.fromEntries(counts.map((c) => [c.category, c._count._all]));
  return NextResponse.json(cats.map((c) => ({ ...c, count: m[c.slug] || 0 })));
}
export async function POST(req: Request) {
  try {
    const label = String((await req.json()).label || "").trim();
    if (label.length < 2) throw new Error("Enter a category name.");
    const slug = slugify(label);
    if (!slug) throw new Error("Use letters or numbers in the name.");
    if (await db.category.findUnique({ where: { slug } })) throw new Error("That category already exists.");
    const last = await db.category.aggregate({ _max: { sortOrder: true } });
    return NextResponse.json(await db.category.create({ data: { slug, label, sortOrder: (last._max.sortOrder ?? 0) + 1 } }));
  } catch (e: any) { return NextResponse.json({ error: e.message || "Could not add." }, { status: 400 }); }
}
