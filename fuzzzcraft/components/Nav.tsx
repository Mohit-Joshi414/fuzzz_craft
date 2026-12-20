"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
export default function Nav() {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState(false);
  const [q, setQ] = useState("");
  const r = useRouter();
  const go = () => setOpen(false);
  return (
    <header className="nav">
      <div className="wrap">
        <Link href="/" className="logo">🌸 FuzzzCraft</Link>
        <nav className={`links ${open ? "open" : ""}`} aria-label="Main">
          <Link href="/" onClick={go}>Home</Link>
          <Link href="/shop" onClick={go}>Shop All</Link>
          <Link href="/shop?category=bouquets" onClick={go}>Bouquets</Link>
          <Link href="/shop?category=pots" onClick={go}>Pots &amp; Plants</Link>
          <Link href="/shop?category=keychains" onClick={go}>Keychains</Link>
          <Link href="/shop?category=wall-decor" onClick={go}>Wall Decor</Link>
          <Link href="/shop?category=home-decor" onClick={go}>Home Decor</Link>
          <Link href="/contact" onClick={go}>Contact Us</Link>
          <Link href="/follow-us" onClick={go}>Follow Us</Link>
          <Link href="/shop" className="btn sm" onClick={go}>Explore Collection</Link>
        </nav>
        <button className="iconbtn s" aria-label="Search" onClick={() => setSearch(!search)} style={{ marginLeft: "auto" }}>🔍</button>
        <button className="iconbtn burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)} style={{ marginLeft: 0 }}>{open ? "✕" : "☰"}</button>
      </div>
      {search && (
        <div className="searchbar"><div className="wrap">
          <input autoFocus placeholder="Search bouquets, keychains, keywords…" value={q} onChange={(e) => setQ(e.target.value)}
            onKeyDown={(e) => { if (e.key === "Enter") { r.push(`/shop?q=${encodeURIComponent(q)}`); setSearch(false); } }} />
        </div></div>
      )}
    </header>
  );
}
