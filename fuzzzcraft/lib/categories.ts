import { db } from "./db";
import { catLabel } from "./utils";
export const DEFAULT_CATEGORIES: [string, string][] = [
  ["bouquets", "Bouquets"], ["pots", "Pots & Plants"], ["keychains", "Keychains"], ["wall-decor", "Wall Decor"],
  ["home-decor", "Home Decor"], ["crochet", "Crochet"], ["resin-art", "Resin Art"],
];
// Creates the starter categories the first time (table empty), so no manual seeding is needed.
export async function getCategories(activeOnly = false) {
  if ((await db.category.count()) === 0) {
    for (const [i, [slug, label]] of DEFAULT_CATEGORIES.entries())
      await db.category.upsert({ where: { slug }, update: {}, create: { slug, label, sortOrder: i } });
  }
  return db.category.findMany({ where: activeOnly ? { active: true } : {}, orderBy: [{ sortOrder: "asc" }, { id: "asc" }] });
}
export function withLabels(products: any[], cats: { slug: string; label: string }[]) {
  const m = Object.fromEntries(cats.map((c) => [c.slug, c.label]));
  return products.map((p) => ({ ...p, categoryLabel: m[p.category] || catLabel(p.category) }));
}
