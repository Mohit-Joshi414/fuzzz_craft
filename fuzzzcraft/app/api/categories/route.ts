import { NextResponse } from "next/server";
import { getCategories } from "@/lib/categories";
export const dynamic = "force-dynamic";
export async function GET() {
  const c = await getCategories(true);
  return NextResponse.json(c.map(({ slug, label }) => ({ slug, label })));
}
