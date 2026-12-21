"use client";
import { Suspense, useCallback, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import ProductCard from "@/components/ProductCard";
import { COLORS } from "@/lib/utils";

const PRICES = [["Under ₹200", 0, 199], ["₹200–₹500", 200, 500], ["₹500–₹1,000", 500, 1000], ["Above ₹1,000", 1001, 1e9]] as const;
const SORTS = [["relevance", "Relevance"], ["newest", "Newest First"], ["oldest", "Oldest First"], ["price-asc", "Price: Low to High"], ["price-desc", "Price: High to Low"], ["trending", "Trending"], ["popular", "Most Popular"]];

function Shop() {
  const sp = useSearchParams();
  const [q, setQ] = useState(sp.get("q") || "");
  const [category, setCategory] = useState(sp.get("category") || "");
  const [colors, setColors] = useState<string[]>([]);
  const [min, setMin] = useState(0), [max, setMax] = useState(1e9);
  const [sort, setSort] = useState("relevance");
  const [page, setPage] = useState(1);
  const [items, setItems] = useState<any[]>([]);
  const [total, setTotal] = useState(0), [pages, setPages] = useState(1);
  const [loading, setLoading] = useState(true), [error, setError] = useState("");
  const [showF, setShowF] = useState(false);
  const [cats, setCats] = useState<{ slug: string; label: string }[]>([]);
  useEffect(() => { fetch("/api/categories").then((r) => r.json()).then(setCats).catch(() => {}); }, []);

  // react to nav links / search bar changing the URL
  useEffect(() => { setCategory(sp.get("category") || ""); setQ(sp.get("q") || ""); setPage(1); }, [sp]);

  const load = useCallback(async () => {
    setLoading(true); setError("");
    const p = new URLSearchParams({ sort, page: String(page), limit: "12", min: String(min), max: String(max) });
    if (q) p.set("q", q); if (category) p.set("category", category); if (colors.length) p.set("colors", colors.join(","));
    try {
      const r = await fetch("/api/products?" + p); if (!r.ok) throw new Error();
      const d = await r.json();
      setItems((prev) => (page === 1 ? d.items : [...prev, ...d.items])); setTotal(d.total); setPages(d.pages);
    } catch { setError("We couldn't load products. Please try again."); }
    setLoading(false);
  }, [q, category, colors, min, max, sort, page]);
  useEffect(() => { const t = setTimeout(load, 200); return () => clearTimeout(t); }, [load]);

  const reset = () => { setQ(""); setCategory(""); setColors([]); setMin(0); setMax(1e9); setSort("relevance"); setPage(1); };
  const change = (fn: () => void) => { fn(); setPage(1); };
  const toggleColor = (c: string) => change(() => setColors(colors.includes(c) ? colors.filter((x) => x !== c) : [...colors, c]));
  const slider = max >= 1e9 ? 2000 : max;

  return (
    <>
      <div className="pagehead"><h1>Shop All Creations 🌷</h1></div>
      <div className="wrap section">
        <div className="shop">
          <aside className={`filters ${showF ? "" : "closed"}`}>
            <h4>Search</h4>
            <input type="text" placeholder="Name, keyword, category…" value={q} onChange={(e) => change(() => setQ(e.target.value))} />
            <h4>Category</h4>
            <span className={`chip ${!category ? "on" : ""}`} onClick={() => change(() => setCategory(""))}>All</span>
            {cats.map((c) => <span key={c.slug} className={`chip ${category === c.slug ? "on" : ""}`} onClick={() => change(() => setCategory(c.slug))}>{c.label}</span>)}
            <h4>Colour</h4>
            {COLORS.map((c) => <span key={c} className={`chip ${colors.includes(c) ? "on" : ""}`} onClick={() => toggleColor(c)}>{c}</span>)}
            <h4>Price</h4>
            {PRICES.map(([l, a, b]) => <span key={l} className={`chip ${min === a && max === b ? "on" : ""}`} onClick={() => change(() => { setMin(a); setMax(b); })}>{l}</span>)}
            <label className="l" style={{ marginTop: 8, display: "block", fontSize: ".85rem" }}>Max price: {slider >= 2000 ? "Any" : "₹" + slider}</label>
            <input type="range" min={100} max={2000} step={50} value={slider} onChange={(e) => change(() => { setMin(0); setMax(Number(e.target.value) >= 2000 ? 1e9 : Number(e.target.value)); })} />
            <button className="btn alt sm" style={{ marginTop: 16, width: "100%", justifyContent: "center" }} onClick={reset}>Clear all filters</button>
          </aside>
          <section>
            <div className="toolbar">
              <strong>{loading && page === 1 ? "Finding products…" : `${total} product${total === 1 ? "" : "s"} found`}</strong>
              <div style={{ display: "flex", gap: 10 }}>
                <button className="btn alt sm ftoggle" onClick={() => setShowF(!showF)}>Filters</button>
                <select aria-label="Sort" value={sort} onChange={(e) => change(() => setSort(e.target.value))} style={{ width: "auto" }}>{SORTS.map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select>
              </div>
            </div>
            {error && <div className="empty"><p className="err">{error}</p><button className="btn" onClick={load}>Try again</button></div>}
            {loading && page === 1 && <div className="masonry">{[...Array(6)].map((_, i) => <div key={i} className="skel" style={{ height: 240 + (i % 3) * 60 }} />)}</div>}
            {!loading && !error && items.length === 0 && <div className="empty"><h3>No matches yet 🌼</h3><p className="sub" style={{ margin: "8px auto 16px" }}>Try removing a filter or searching a different word.</p><button className="btn" onClick={reset}>Clear filters</button></div>}
            {items.length > 0 && !(loading && page === 1) && <div className="masonry">{items.map((p) => <ProductCard key={p.id} p={p} />)}</div>}
            {page < pages && <p style={{ textAlign: "center" }}><button className="btn" disabled={loading} onClick={() => setPage(page + 1)}>{loading ? "Loading…" : "Load more"}</button></p>}
          </section>
        </div>
      </div>
    </>
  );
}
export default function ShopPage() { return <Suspense fallback={<div className="wrap section">Loading…</div>}><Shop /></Suspense>; }
