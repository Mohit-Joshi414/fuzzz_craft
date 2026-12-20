import { db } from "./db";
export const SETTING_DEFAULTS: Record<string, string> = {
  youtube: "https://youtube.com/@fuzzzcraft?si=zHOeNnq7FBq47L3G",
  instagram: "https://www.instagram.com/fuzzz_craft?jplx=MWo1bzhlNzIyM2sxbw==",
  facebook: "https://www.facebook.com/share/19mMAFNghM/",
  pinterest: "https://pinterest.com/",
  email: "fuzzzcraft5@gmail.com",
};
export async function getSettings() {
  const rows = await db.setting.findMany();
  return { ...SETTING_DEFAULTS, ...Object.fromEntries(rows.map((r) => [r.key, r.value])) };
}
