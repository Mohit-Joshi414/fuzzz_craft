import Link from "next/link";
import { catLabel, inr, ratio } from "@/lib/utils";
export default function ProductCard({ p }: { p: any }) {
  const img = p.primaryImage || p.images?.[0] || "/seed/bouquet.svg";
  return (
    <Link href={`/product/${p.slug}`} className="card">
      <div className="im" style={{ aspectRatio: ratio(p.id) }}>
        <img src={img} alt={p.name} loading="lazy" />
        <div className="badges">
          {p.isNew && <span className="badge new">New</span>}
          {p.trending && <span className="badge tr">Trending</span>}
        </div>
        <span className="view">View details</span>
      </div>
      <div className="info">
        <div className="cat-l">{p.categoryLabel || catLabel(p.category)}</div>
        <h3>{p.name}</h3>
        <p>{p.description.length > 80 ? p.description.slice(0, 80) + "…" : p.description}</p>
        <span className="price">{inr(p.price)}</span>
      </div>
    </Link>
  );
}
