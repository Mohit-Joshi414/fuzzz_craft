export const CATEGORIES = [
  { slug: "bouquets", label: "Bouquets" },
  { slug: "pots", label: "Pots & Plants" },
  { slug: "keychains", label: "Keychains" },
  { slug: "wall-decor", label: "Wall Decor" },
  { slug: "home-decor", label: "Home Decor" },
];
export const COLORS = ["Pink", "Red", "Yellow", "Blue", "Purple", "White", "Green", "Multicolour", "Other"];
export const catLabel = (s: string) => CATEGORIES.find((c) => c.slug === s)?.label || s.replace(/-/g, " ").replace(/\b\w/g, (m) => m.toUpperCase());
export const inr = (n: number) => "₹" + n.toLocaleString("en-IN");
const parse = (s: string) => { try { return JSON.parse(s); } catch { return []; } };
export const shape = (p: any) => ({ ...p, images: parse(p.images), colors: parse(p.colors), tags: parse(p.tags) });
export const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
export const waLink = (name?: string) => {
  const msg = name ? `Hi FuzzzCraft! I'm interested in ${name}. Could you please share more details?` : "Hi FuzzzCraft! I'd love to know more about your creations.";
  return `https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || ""}?text=${encodeURIComponent(msg)}`;
};
const RATIOS = ["4/5", "1/1", "3/4", "5/6", "4/6"];
export const ratio = (id: number) => RATIOS[id % RATIOS.length];
