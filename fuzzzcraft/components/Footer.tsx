import Link from "next/link";
import { CATEGORIES } from "@/lib/utils";
import { getSettings } from "@/lib/settings";
export default async function Footer() {
  const s = await getSettings();
  return (
    <footer className="footer"><div className="wrap">
      <div className="fgrid">
        <div><div className="logo">🌸 FuzzzCraft</div><p style={{ marginTop: 8, color: "var(--soft)" }}>Handmade pipe-cleaner flowers, bouquets and little gifts, made with love.</p>
          <p style={{ marginTop: 12, fontSize: "1.4rem" }}>
            <a href={s.youtube} target="_blank" rel="noopener noreferrer" aria-label="YouTube">▶️</a>{" "}
            <a href={s.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram">📸</a>{" "}
            <a href={s.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook">👍</a>{" "}
            <a href={s.pinterest} target="_blank" rel="noopener noreferrer" aria-label="Pinterest">📌</a></p></div>
        <div><h4>Explore</h4><ul><li><Link href="/">Home</Link></li><li><Link href="/shop">Shop All</Link></li><li><Link href="/contact">Contact Us</Link></li><li><Link href="/follow-us">Follow Us</Link></li></ul></div>
        <div><h4>Categories</h4><ul>{CATEGORIES.map((c) => <li key={c.slug}><Link href={`/shop?category=${c.slug}`}>{c.label}</Link></li>)}</ul></div>
        <div><h4>Contact</h4><ul><li>✉️ {s.email}</li><li><a href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER}`} target="_blank" rel="noopener noreferrer">💬 WhatsApp us</a></li></ul></div>
      </div>
      <p className="copy">© {new Date().getFullYear()} FuzzzCraft. Little things, handmade with love.</p>
    </div></footer>
  );
}
