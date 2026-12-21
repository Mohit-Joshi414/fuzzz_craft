"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
export default function Nav({ categories }: { categories: { slug: string; label: string }[] }) {
  const [open, setOpen] = useState(false);
  const [dd, setDd] = useState(false);
  const [search, setSearch] = useState(false);
  const [q, setQ] = useState("");
  const r = useRouter();
  const go = () => { setOpen(false); setDd(false); };
  return (
    <header className="nav">
      <div className="wrap">
        <Link href="/" className="logo" aria-label="FuzzzCraft home"><span className="wm">Fuzzz<b>Craft</b></span></Link>
        <nav className={`links ${open ? "open" : ""}`} aria-label="Main">
          <Link href="/" onClick={go}>Home</Link>
          <Link href="/shop" onClick={go}>Shop All</Link>
          <div className={`dd ${dd ? "open" : ""}`}>
            <button className="ddbtn" onClick={() => setDd(!dd)} aria-expanded={dd}>Categories ▾</button>
            <div className="dd-menu">{categories.map((c) => <Link key={c.slug} href={`/shop?category=${c.slug}`} onClick={go}>{c.label}</Link>)}</div>
          </div>
          <div className="mcats">{categories.map((c) => <Link key={c.slug} href={`/shop?category=${c.slug}`} onClick={go}>{c.label}</Link>)}</div>
          <Link href="/contact" onClick={go}>Contact Us</Link>
          <Link href="/follow-us" onClick={go}>Follow Us</Link>
          <Link href="/shop" className="btn sm" onClick={go}>Explore Collection</Link>
        </nav>
        <button className="iconbtn sbtn" aria-label="Search" onClick={() => setSearch(!search)}>🔍</button>
        <button className="iconbtn burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? "✕" : "☰"}</button>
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
