import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { db } from "@/lib/db";
import { inr, shape, waLink } from "@/lib/utils";
import { getCategories, withLabels } from "@/lib/categories";
import ProductCard from "@/components/ProductCard";
import Gallery from "./Gallery";
export const dynamic = "force-dynamic";
const HEX: Record<string, string> = { Pink: "#f4a6c3", Red: "#e0485c", Yellow: "#f7d94c", Blue: "#6aa7e8", Purple: "#a07be0", White: "#ffffff", Green: "#7fb069", Multicolour: "linear-gradient(135deg,#f4a6c3,#f7d94c,#6aa7e8)", Other: "#ccc" };

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const p = await db.product.findUnique({ where: { slug: params.slug } });
  if (!p) return { title: "Not found" };
  return { title: p.seoTitle || p.name, description: p.seoDescription || p.description.slice(0, 150) };
}
export default async function ProductPage({ params }: { params: { slug: string } }) {
  const row = await db.product.findUnique({ where: { slug: params.slug } });
  if (!row || !row.published) notFound();
  const cats = await getCategories();
  const cat = cats.find((c) => c.slug === row.category);
  if (cat && !cat.active) notFound();
  const label = cat?.label || row.category;
  await db.product.update({ where: { id: row.id }, data: { views: { increment: 1 } } });
  const p = shape(row);
  const related = withLabels((await db.product.findMany({ where: { category: p.category, published: true, NOT: { id: p.id } }, take: 4 })).map(shape), cats);
  const imgs = p.images.length ? p.images : [p.primaryImage || "/seed/bouquet.svg"];
  const first = p.primaryImage || imgs[0];
  return (
    <div className="wrap section">
      <div className="crumbs"><Link href="/">Home</Link> / <Link href={`/shop?category=${p.category}`}>{label}</Link> / {p.name}</div>
      <div className="pd">
        <Gallery images={[first, ...imgs.filter((i: string) => i !== first)]} alt={p.name} />
        <div>
          <div className="cat-l" style={{ color: "var(--lav-d)", fontWeight: 700 }}>{label}</div>
          <h1 style={{ fontSize: "2.4rem", margin: "4px 0 8px" }}>{p.name}</h1>
          <div className="price" style={{ fontSize: "1.8rem" }}>{inr(p.price)}</div>
          <p style={{ margin: "14px 0" }}>{p.description}</p>
          <dl className="spec">
            <dt>Colours</dt><dd>{p.colors.length ? p.colors.map((c: string) => <span key={c} style={{ marginRight: 12 }}><i className="dot" style={{ background: HEX[c] || "#ccc" }} />{c}</span>) : "—"}</dd>
            <dt>Size</dt><dd>{p.dimensions || "—"}</dd>
            <dt>Material</dt><dd>{p.materials}</dd>
            <dt>Customisation</dt><dd>{p.customisable ? "Available — just ask!" : "Not available"}</dd>
            <dt>Prep time</dt><dd>{p.prepTime || "—"}</dd>
            <dt>Availability</dt><dd>{p.availability}</dd>
          </dl>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            <a className="btn green" href={waLink(p.name)} target="_blank" rel="noopener noreferrer">💬 Enquire on WhatsApp</a>
            <Link className="btn alt" href={`/contact?product=${encodeURIComponent(p.name)}`}>Contact Us</Link>
          </div>
        </div>
      </div>
      {related.length > 0 && <section style={{ marginTop: 70 }}><h2 style={{ marginBottom: 20 }}>You May Also Like</h2><div className="masonry">{related.map((r) => <ProductCard key={r.id} p={r} />)}</div></section>}
    </div>
  );
}
