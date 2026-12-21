"use client";
import { useCallback, useEffect, useState } from "react";
import { COLORS, inr } from "@/lib/utils";

const blank = { name: "", description: "", price: "", category: "bouquets", images: [] as string[], primaryImage: "", colors: [] as string[], dimensions: "", materials: "Pipe cleaners", customisable: false, prepTime: "", availability: "In Stock", featured: false, trending: false, isNew: false, tags: "", seoTitle: "", seoDescription: "", published: true };
const api = async (url: string, method = "GET", body?: any) => {
  const r = await fetch(url, { method, headers: { "Content-Type": "application/json" }, body: body ? JSON.stringify(body) : undefined });
  const d = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(d.error || "Request failed");
  return d;
};

export default function Admin() {
  const [tab, setTab] = useState<"products" | "categories" | "enquiries" | "social">("products");
  const [products, setProducts] = useState<any[]>([]);
  const [form, setForm] = useState<any>(null); // null = list view
  const [editId, setEditId] = useState<number | null>(null);
  const [q, setQ] = useState(""), [cat, setCat] = useState("");
  const [msg, setMsg] = useState(""), [err, setErr] = useState(""), [busy, setBusy] = useState(false);
  const [enq, setEnq] = useState<any[]>([]);
  const [soc, setSoc] = useState<any>({});
  const [cats, setCats] = useState<any[]>([]);
  const [newCat, setNewCat] = useState("");
  const catName = (s: string) => cats.find((c) => c.slug === s)?.label || s;
  const loadCats = useCallback(() => api("/api/admin/categories").then(setCats).catch((e) => setErr(e.message)), []);

  const loadProducts = useCallback(() => api("/api/admin/products").then(setProducts).catch((e) => setErr(e.message)), []);
  useEffect(() => { loadProducts(); loadCats(); api("/api/admin/enquiries").then(setEnq).catch(() => {}); api("/api/settings").then(setSoc).catch(() => {}); }, [loadProducts, loadCats]);
  const flash = (m: string) => { setMsg(m); setErr(""); setTimeout(() => setMsg(""), 3000); };

  const edit = (p?: any) => {
    setErr("");
    setEditId(p?.id ?? null);
    setForm(p ? { ...p, price: String(p.price), tags: p.tags.join(", ") } : { ...blank });
  };
  const set = (k: string, v: any) => setForm({ ...form, [k]: v });

  async function upload(files: FileList | null) {
    if (!files) return; setBusy(true); setErr("");
    const urls: string[] = [];
    try {
      for (const file of Array.from(files)) {
        const fd = new FormData(); fd.append("file", file);
        const r = await fetch("/api/admin/upload", { method: "POST", body: fd }); const d = await r.json();
        if (!r.ok) throw new Error(d.error); urls.push(d.url);
      }
      const images = [...form.images, ...urls];
      setForm({ ...form, images, primaryImage: form.primaryImage || images[0] });
    } catch (e: any) { setErr(e.message); }
    setBusy(false);
  }
  const removeImg = (u: string) => { const images = form.images.filter((x: string) => x !== u); setForm({ ...form, images, primaryImage: form.primaryImage === u ? images[0] || "" : form.primaryImage }); };

  async function save(e: React.FormEvent) {
    e.preventDefault(); setBusy(true); setErr("");
    const body = { ...form, tags: form.tags.split(",").map((t: string) => t.trim()).filter(Boolean) };
    try {
      await api(editId ? `/api/admin/products/${editId}` : "/api/admin/products", editId ? "PUT" : "POST", body);
      flash(editId ? "Product updated." : "Product added."); setForm(null); loadProducts();
    } catch (e: any) { setErr(e.message); }
    setBusy(false);
  }
  async function del(p: any) { if (!confirm(`Delete "${p.name}"? This can't be undone.`)) return; await api(`/api/admin/products/${p.id}`, "DELETE"); flash("Product deleted."); loadProducts(); }
  async function togglePub(p: any) { await api(`/api/admin/products/${p.id}`, "PUT", { __partial: true, published: !p.published }); loadProducts(); }
  async function saveSocial() { try { await api("/api/admin/settings", "PUT", soc); flash("Social links saved."); } catch (e: any) { setErr(e.message); } }
  const catApi = async (fn: () => Promise<any>, ok?: string) => { try { await fn(); if (ok) flash(ok); loadCats(); } catch (e: any) { setErr(e.message); } };
  const addCat = () => catApi(async () => { await api("/api/admin/categories", "POST", { label: newCat }); setNewCat(""); }, "Category added.");
  const toggleCat = (c: any) => catApi(() => api(`/api/admin/categories/${c.id}`, "PUT", { active: !c.active }), c.active ? "Category hidden from the website." : "Category is now visible.");
  const renameCat = (c: any) => { const l = prompt("New name for this category", c.label); if (l) catApi(() => api(`/api/admin/categories/${c.id}`, "PUT", { label: l }), "Renamed."); };
  const delCat = (c: any) => { if (confirm(`Delete category "${c.label}"?`)) catApi(() => api(`/api/admin/categories/${c.id}`, "DELETE"), "Category deleted."); };
  const moveCat = (i: number, d: number) => { const a = [...cats]; [a[i], a[i + d]] = [a[i + d], a[i]]; catApi(() => Promise.all(a.map((c, n) => api(`/api/admin/categories/${c.id}`, "PUT", { sortOrder: n })))); };
  async function logout() { await api("/api/admin/logout", "POST"); window.location.href = "/admin/login"; }

  const shown = products.filter((p) => (!cat || p.category === cat) && (!q || (p.name + p.description + p.tags.join(" ")).toLowerCase().includes(q.toLowerCase())));

  return (
    <div className="wrap section">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 10, marginBottom: 20 }}>
        <h1 style={{ display: "flex", alignItems: "center", gap: 12 }}><img src="/logo.png" alt="" style={{ width: 52, height: 52, borderRadius: "50%" }} />Admin</h1><button className="btn alt sm" onClick={logout}>Log out</button>
      </div>
      <div className="tabs">{(["products", "categories", "enquiries", "social"] as const).map((t) => <button key={t} className={`chip ${tab === t ? "on" : ""}`} onClick={() => { setTab(t); setForm(null); }}>{t === "social" ? "Social links" : t[0].toUpperCase() + t.slice(1)}{t === "enquiries" ? ` (${enq.length})` : ""}</button>)}</div>
      {msg && <div className="ok" role="status" style={{ marginBottom: 14 }}>{msg}</div>}
      {err && <p className="err" role="alert" style={{ marginBottom: 14 }}>{err}</p>}

      {tab === "products" && !form && (
        <div className="panel">
          <div className="toolbar">
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
              <input className="field" style={{ width: 220 }} placeholder="Search products…" value={q} onChange={(e) => setQ(e.target.value)} />
              <select className="field" style={{ width: 170 }} value={cat} onChange={(e) => setCat(e.target.value)}><option value="">All categories</option>{cats.map((c) => <option key={c.slug} value={c.slug}>{c.label}{c.active ? "" : " (hidden)"}</option>)}</select>
            </div>
            <button className="btn" onClick={() => edit()}>+ Add new product</button>
          </div>
          {shown.length === 0 && <p className="sub">No products found. Add your first one!</p>}
          {shown.map((p) => (
            <div className="row" key={p.id}>
              <img src={p.primaryImage || "/seed/bouquet.svg"} alt="" />
              <div className="grow"><b>{p.name}</b><br /><small>{catName(p.category)} · {inr(p.price)} · {p.published ? "Published" : "Hidden"}{p.featured ? " · Featured" : ""}{p.trending ? " · Trending" : ""}{p.isNew ? " · New" : ""}</small></div>
              <button className="btn alt sm" onClick={() => togglePub(p)}>{p.published ? "Unpublish" : "Publish"}</button>
              <button className="btn alt sm" onClick={() => edit(p)}>Edit</button>
              <button className="btn danger sm" onClick={() => del(p)}>Delete</button>
            </div>))}
        </div>
      )}

      {tab === "products" && form && (
        <form className="panel agrid" onSubmit={save}>
          <h2 className="full">{editId ? "Edit product" : "Add new product"}</h2>
          <div><label className="l">Product name *</label><input className="field" value={form.name} onChange={(e) => set("name", e.target.value)} /></div>
          <div><label className="l">Price (₹) *</label><input className="field" type="number" min="0" value={form.price} onChange={(e) => set("price", e.target.value)} /></div>
          <div className="full"><label className="l">Description *</label><textarea className="field" value={form.description} onChange={(e) => set("description", e.target.value)} /></div>
          <div><label className="l">Category *</label><select className="field" value={form.category} onChange={(e) => set("category", e.target.value)}>{cats.map((c) => <option key={c.slug} value={c.slug}>{c.label}{c.active ? "" : " (hidden)"}</option>)}</select></div>
          <div><label className="l">Availability</label><select className="field" value={form.availability} onChange={(e) => set("availability", e.target.value)}><option>In Stock</option><option>Made to Order</option><option>Out of Stock</option></select></div>
          <div className="full"><label className="l">Images (you can pick several). Click an image to make it the primary one.</label>
            <input type="file" accept="image/*" multiple onChange={(e) => upload(e.target.files)} />
            {busy && <small> Uploading…</small>}
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 10 }}>
              {form.images.map((u: string) => <div key={u} className={`thumb-edit ${form.primaryImage === u ? "prim" : ""}`}><img src={u} alt="" onClick={() => set("primaryImage", u)} title="Set as primary" /><button type="button" onClick={() => removeImg(u)} aria-label="Remove image">×</button></div>)}
            </div></div>
          <div className="full"><label className="l">Available colours</label>{COLORS.map((c) => <label key={c} className="check"><input type="checkbox" checked={form.colors.includes(c)} onChange={() => set("colors", form.colors.includes(c) ? form.colors.filter((x: string) => x !== c) : [...form.colors, c])} />{c}</label>)}</div>
          <div><label className="l">Dimensions</label><input className="field" value={form.dimensions} onChange={(e) => set("dimensions", e.target.value)} placeholder="e.g. 30 cm tall" /></div>
          <div><label className="l">Materials</label><input className="field" value={form.materials} onChange={(e) => set("materials", e.target.value)} /></div>
          <div><label className="l">Estimated preparation time</label><input className="field" value={form.prepTime} onChange={(e) => set("prepTime", e.target.value)} placeholder="e.g. 2-3 days" /></div>
          <div><label className="l">Tags (comma separated)</label><input className="field" value={form.tags} onChange={(e) => set("tags", e.target.value)} /></div>
          <div className="full">{([["customisable", "Customisation available"], ["featured", "Featured on homepage"], ["trending", "Trending"], ["isNew", "New arrival"], ["published", "Published"]] as const).map(([k, l]) => <label key={k} className="check"><input type="checkbox" checked={!!form[k]} onChange={(e) => set(k, e.target.checked)} />{l}</label>)}</div>
          <div><label className="l">SEO title</label><input className="field" value={form.seoTitle} onChange={(e) => set("seoTitle", e.target.value)} /></div>
          <div><label className="l">SEO description</label><input className="field" value={form.seoDescription} onChange={(e) => set("seoDescription", e.target.value)} /></div>
          <div className="full" style={{ display: "flex", gap: 10 }}><button className="btn" disabled={busy}>{busy ? "Saving…" : "Save product"}</button><button type="button" className="btn alt" onClick={() => setForm(null)}>Cancel</button></div>
        </form>
      )}

      {tab === "categories" && (
        <div className="panel">
          <div className="toolbar"><div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            <input className="field" style={{ width: 260 }} placeholder="New category name (e.g. Macramé)" value={newCat} onChange={(e) => setNewCat(e.target.value)} />
            <button className="btn" onClick={addCat}>+ Add category</button></div></div>
          <p className="sub">Turn a category off to hide it, and its products, from the website. Nothing gets deleted. Use ▲ ▼ to change the menu order.</p>
          {cats.map((c, i) => (
            <div className="row" key={c.id}>
              <div className="grow"><b>{c.label}</b><br /><small>{c.count} product{c.count === 1 ? "" : "s"} · {c.active ? "Visible on website" : "Hidden"}</small></div>
              <button className="btn alt sm" disabled={i === 0} onClick={() => moveCat(i, -1)} aria-label="Move up">▲</button>
              <button className="btn alt sm" disabled={i === cats.length - 1} onClick={() => moveCat(i, 1)} aria-label="Move down">▼</button>
              <button className="btn alt sm" onClick={() => renameCat(c)}>Rename</button>
              <button className="btn sm" onClick={() => toggleCat(c)}>{c.active ? "Turn off" : "Turn on"}</button>
              <button className="btn danger sm" onClick={() => delCat(c)}>Delete</button>
            </div>))}
        </div>
      )}

      {tab === "enquiries" && (
        <div className="panel">{enq.length === 0 && <p className="sub">No enquiries yet.</p>}
          {enq.map((e) => (
            <div className="row" key={e.id}><div className="grow"><b>{e.name}</b> · <a href={`mailto:${e.email}`}>{e.email}</a>{e.phone && ` · ${e.phone}`}<br /><small>{e.product && `About: ${e.product} · `}{new Date(e.createdAt).toLocaleString()}</small><p>{e.message}</p></div>
              <button className="btn danger sm" onClick={async () => { await api("/api/admin/enquiries", "DELETE", { id: e.id }); setEnq(enq.filter((x) => x.id !== e.id)); }}>Delete</button></div>))}
        </div>
      )}

      {tab === "social" && (
        <div className="panel agrid">
          {["youtube", "instagram", "facebook", "pinterest", "meesho", "email"].map((k) => <div key={k}><label className="l">{k[0].toUpperCase() + k.slice(1)}</label><input className="field" value={soc[k] || ""} onChange={(e) => setSoc({ ...soc, [k]: e.target.value })} /></div>)}
          <div className="full"><button className="btn" onClick={saveSocial}>Save links</button></div>
        </div>
      )}
    </div>
  );
}
