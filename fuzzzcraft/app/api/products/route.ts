import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { shape } from "@/lib/utils";
import { getCategories, withLabels } from "@/lib/categories";
export const dynamic = "force-dynamic";
export async function GET(req: NextRequest) {
  try {
    const sp = req.nextUrl.searchParams;
    const q = (sp.get("q") || "").toLowerCase().trim();
    const category = sp.get("category") || "";
    const colors = (sp.get("colors") || "").split(",").filter(Boolean);
    const min = Number(sp.get("min") || 0), max = Number(sp.get("max") || 1e9);
    const sort = sp.get("sort") || "relevance";
    const page = Math.max(1, Number(sp.get("page") || 1)), limit = Math.min(60, Number(sp.get("limit") || 12));
    const featured = sp.get("featured"), trending = sp.get("trending");
    const cats = await getCategories();
    const active = cats.filter((c) => c.active).map((c) => c.slug);
    const catWhere = category ? (active.includes(category) ? category : "__none__") : { in: active };
    const rows = withLabels((await db.product.findMany({ where: { published: true, category: catWhere, ...(featured && { featured: true }), ...(trending && { trending: true }) } })).map(shape), cats);
    let list = rows.filter((p) => p.price >= min && p.price <= max);
    if (colors.length) list = list.filter((p) => p.colors.some((c: string) => colors.includes(c)));
    if (q) {
      const words = q.split(/\s+/);
      list = list.filter((p) => { const hay = `${p.name} ${p.category} ${p.description} ${p.tags.join(" ")}`.toLowerCase(); return words.every((w) => hay.includes(w)); });
    }
    const t = (d: Date) => new Date(d).getTime();
    const sorters: Record<string, (a: any, b: any) => number> = {
      relevance: (a, b) => Number(b.featured) - Number(a.featured) || Number(b.trending) - Number(a.trending) || t(b.createdAt) - t(a.createdAt),
      newest: (a, b) => t(b.createdAt) - t(a.createdAt),
      oldest: (a, b) => t(a.createdAt) - t(b.createdAt),
      "price-asc": (a, b) => a.price - b.price,
      "price-desc": (a, b) => b.price - a.price,
      trending: (a, b) => Number(b.trending) - Number(a.trending) || b.views - a.views,
      popular: (a, b) => b.views - a.views,
    };
    list.sort(sorters[sort] || sorters.relevance);
    const total = list.length;
    return NextResponse.json({ items: list.slice((page - 1) * limit, page * limit), total, page, pages: Math.ceil(total / limit) });
  } catch (e) { return NextResponse.json({ error: "Could not load products." }, { status: 500 }); }
}
