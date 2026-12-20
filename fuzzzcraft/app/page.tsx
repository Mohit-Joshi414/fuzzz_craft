import Link from "next/link";
import { db } from "@/lib/db";
import { CATEGORIES, shape } from "@/lib/utils";
import { getSettings } from "@/lib/settings";
import ProductCard from "@/components/ProductCard";
export const dynamic = "force-dynamic";
const CAT_IMG: Record<string, string> = { bouquets: "bouquet", pots: "pot", keychains: "keychain", "wall-decor": "wall", "home-decor": "home" };
const CAT_NAME: Record<string, string> = { bouquets: "Handmade Bouquets", pots: "Cute Flower Pots", keychains: "Adorable Keychains", "wall-decor": "Wall Decor", "home-decor": "Home Decor" };
export default async function Home() {
  const [all, s] = await Promise.all([db.product.findMany({ where: { published: true }, orderBy: { createdAt: "desc" } }), getSettings()]);
  const products = all.map(shape);
  const trending = products.filter((p) => p.trending || p.featured).slice(0, 8);
  const hero = (products.filter((p) => p.featured).length ? products.filter((p) => p.featured) : products).slice(0, 4);
  const catCover = (slug: string) => products.find((p) => p.category === slug)?.primaryImage || `/seed/${CAT_IMG[slug]}.svg`;
  return (
    <>
      <section className="hero">
        <div className="blob" style={{ width: 200, height: 200, background: "var(--peach)", top: -60, left: -40 }} />
        <div className="wrap">
          <div>
            <h1>Little Things, Handmade with Love 💗</h1>
            <p>Turning colourful pipe cleaners into adorable little pieces of happiness.</p>
            <div className="cta"><Link className="btn" href="/shop">Explore Our Collection</Link><Link className="btn alt" href="/contact">Get in Touch</Link></div>
          </div>
          <div className="hero-art">{hero.map((p) => <img key={p.id} src={p.primaryImage || "/seed/bouquet.svg"} alt={p.name} />)}</div>
        </div>
      </section>
      <section className="section"><div className="wrap">
        <h2>Featured Categories</h2><p className="sub">Pick a corner of the garden to wander through.</p>
        <div className="cats">{CATEGORIES.map((c) => (
          <Link key={c.slug} href={`/shop?category=${c.slug}`} className="cat"><img src={catCover(c.slug)} alt={CAT_NAME[c.slug]} loading="lazy" /><span>{CAT_NAME[c.slug]}</span></Link>))}</div>
      </div></section>
      <section className="section" style={{ paddingTop: 0 }}><div className="wrap">
        <h2>Trending Creations</h2><p className="sub">What everyone is falling in love with right now.</p>
        {trending.length ? <div className="masonry">{trending.map((p) => <ProductCard key={p.id} p={p} />)}</div>
          : <div className="empty">No trending products yet. Mark products as trending in the admin panel.</div>}
        <p style={{ textAlign: "center", marginTop: 20 }}><Link className="btn alt" href="/shop">See everything</Link></p>
      </div></section>
      <section className="section"><div className="wrap">
        <h2>Why FuzzzCraft?</h2><p className="sub">Every piece is shaped by hand, one petal at a time.</p>
        <div className="why">
          {[["🧶", "100% Handmade Creations"], ["💗", "Made with Love"], ["🎁", "Customised Gifts"], ["✨", "Unique Designs"], ["🎉", "Perfect for Every Occasion"]].map(([i, t]) => <div key={t}><b>{i}</b><h3>{t}</h3></div>)}
        </div>
      </div></section>
      <section className="section"><div className="wrap"><div className="social-band">
        <h2>Stay Inspired with FuzzzCraft</h2>
        <p className="sub" style={{ margin: "0 auto 18px" }}>Follow us for more colourful creations!</p>
        <a className="btn" href={s.youtube} target="_blank" rel="noopener noreferrer">▶️ YouTube</a>
        <a className="btn alt" href={s.instagram} target="_blank" rel="noopener noreferrer">📸 Instagram</a>
        <Link className="btn alt" href="/follow-us">All socials</Link>
      </div></div></section>
    </>
  );
}
