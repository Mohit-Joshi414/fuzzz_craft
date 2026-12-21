"use client";
import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { waLink } from "@/lib/utils";

function Contact() {
  const sp = useSearchParams();
  const [f, setF] = useState({ name: "", email: "", phone: "", product: sp.get("product") || "", message: "" });
  const [names, setNames] = useState<string[]>([]);
  const [s, setS] = useState<any>({});
  const [err, setErr] = useState(""), [done, setDone] = useState(false), [busy, setBusy] = useState(false);
  useEffect(() => {
    fetch("/api/products?limit=60").then((r) => r.json()).then((d) => setNames(d.items.map((p: any) => p.name))).catch(() => {});
    fetch("/api/settings").then((r) => r.json()).then(setS).catch(() => {});
  }, []);
  const set = (k: string) => (e: any) => setF({ ...f, [k]: e.target.value });
  async function submit(e: React.FormEvent) {
    e.preventDefault(); setErr("");
    if (f.name.trim().length < 2) return setErr("Please enter your name.");
    if (!/^\S+@\S+\.\S+$/.test(f.email)) return setErr("Please enter a valid email address.");
    if (f.message.trim().length < 5) return setErr("Please write a short message.");
    setBusy(true);
    const r = await fetch("/api/enquiries", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(f) }).catch(() => null);
    setBusy(false);
    if (r?.ok) { setDone(true); setF({ name: "", email: "", phone: "", product: "", message: "" }); }
    else setErr((await r?.json().catch(() => null))?.error || "Could not send. Please try again.");
  }
  return (
    <>
      <div className="pagehead"><h1>Let&apos;s Create Something Beautiful Together! 💗</h1></div>
      <div className="wrap section two">
        <form className="form" onSubmit={submit} noValidate>
          {done && <div className="ok" role="status">Thank you! Your message is on its way to us. We&apos;ll reply soon 💗</div>}
          <input className="field" placeholder="Your name" value={f.name} onChange={set("name")} aria-label="Name" />
          <input className="field" type="email" placeholder="Email address" value={f.email} onChange={set("email")} aria-label="Email" />
          <input className="field" placeholder="Phone number (optional)" value={f.phone} onChange={set("phone")} aria-label="Phone" />
          <select className="field" value={f.product} onChange={set("product")} aria-label="Product of interest">
            <option value="">Product of interest (optional)</option>
            {f.product && !names.includes(f.product) && <option>{f.product}</option>}
            {names.map((n) => <option key={n}>{n}</option>)}<option>Custom order</option>
          </select>
          <textarea className="field" placeholder="Your message" value={f.message} onChange={set("message")} aria-label="Message" />
          {err && <p className="err" role="alert">{err}</p>}
          <button className="btn" disabled={busy}>{busy ? "Sending…" : "Send Message"}</button>
        </form>
        <div style={{ display: "grid", gap: 18, alignContent: "start" }}>
          <div className="panel"><h3>Say hello</h3><p style={{ margin: "10px 0 14px" }}>✉️ {s.email}</p>
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
              <a className="btn green sm" href={waLink()} target="_blank" rel="noopener noreferrer">💬 WhatsApp</a>
              {s.instagram && <a className="btn alt sm" href={s.instagram} target="_blank" rel="noopener noreferrer">📸 Instagram</a>}
              {s.youtube && <a className="btn alt sm" href={s.youtube} target="_blank" rel="noopener noreferrer">▶️ YouTube</a>}
              {s.meesho && <a className="btn alt sm" href={s.meesho} target="_blank" rel="noopener noreferrer">🛍️ Meesho</a>}
            </div></div>
          <div className="panel" style={{ background: "var(--peach)" }}><h3>Custom orders</h3>
            <p style={{ marginTop: 8 }}>Have a unique idea in mind? Tell us what you imagine, and we&apos;ll try to bring it to life!</p></div>
        </div>
      </div>
    </>
  );
}
export default function Page() { return <Suspense><Contact /></Suspense>; }
