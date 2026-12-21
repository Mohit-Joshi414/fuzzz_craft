import { db } from "./db";
export const SETTING_DEFAULTS: Record<string, string> = {
  youtube: "https://youtube.com/@fuzzzcraft?si=tU7mcX8zWI16ESqw",
  instagram: "https://instagram.com/",
  facebook: "https://facebook.com/",
  pinterest: "https://pinterest.com/",
  meesho: "https://www.meesho.com/FuzzzCraft?_ms=3.0.3",
  email: "hello@fuzzzcraft.com",
};
export async function getSettings() {
  const rows = await db.setting.findMany();
  return { ...SETTING_DEFAULTS, ...Object.fromEntries(rows.map((r) => [r.key, r.value])) };
}
