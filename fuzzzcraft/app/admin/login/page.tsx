"use client";
import { useState } from "react";
export default function Login() {
  const [email, setEmail] = useState(""), [password, setPassword] = useState(""), [err, setErr] = useState(""), [busy, setBusy] = useState(false);
  async function submit(e: React.FormEvent) {
    e.preventDefault(); setBusy(true); setErr("");
    const r = await fetch("/api/admin/login", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email, password }) });
    if (r.ok) window.location.href = "/admin"; else { setErr((await r.json()).error || "Login failed."); setBusy(false); }
  }
  return (
    <div className="wrap section" style={{ maxWidth: 460 }}>
      <form className="form" onSubmit={submit}>
        <img src="/logo.png" alt="FuzzzCraft" style={{ width: 90, height: 90, borderRadius: "50%", margin: "0 auto" }} />
        <h2 style={{ textAlign: "center" }}>Admin login 🔐</h2>
        <input className="field" type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        <input className="field" type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required />
        {err && <p className="err" role="alert">{err}</p>}
        <button className="btn" disabled={busy}>{busy ? "Signing in…" : "Sign in"}</button>
      </form>
    </div>
  );
}
