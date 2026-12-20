import { CATEGORIES } from "./utils";
// Validates admin product payload and converts it to DB shape. Throws Error(message) on bad input.
export function toData(b: any) {
  const name = String(b.name || "").trim();
  const description = String(b.description || "").trim();
  const price = Math.round(Number(b.price));
  if (name.length < 2) throw new Error("Product name is required.");
  if (description.length < 5) throw new Error("Description is required.");
  if (!Number.isFinite(price) || price < 0) throw new Error("Enter a valid price.");
  if (!CATEGORIES.some((c) => c.slug === b.category)) throw new Error("Choose a category.");
  const images: string[] = Array.isArray(b.images) ? b.images : [];
  const arr = (v: any) => (Array.isArray(v) ? v.map(String) : []);
  return {
    name, description, price, category: b.category,
    images: JSON.stringify(images),
    primaryImage: b.primaryImage || images[0] || "",
    colors: JSON.stringify(arr(b.colors)), tags: JSON.stringify(arr(b.tags)),
    dimensions: String(b.dimensions || ""), materials: String(b.materials || "Pipe cleaners"),
    customisable: !!b.customisable, prepTime: String(b.prepTime || ""),
    availability: String(b.availability || "In Stock"),
    featured: !!b.featured, trending: !!b.trending, isNew: !!b.isNew, published: b.published !== false,
    seoTitle: String(b.seoTitle || ""), seoDescription: String(b.seoDescription || ""),
  };
}
