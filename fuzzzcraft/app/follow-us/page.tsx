import { getSettings } from "@/lib/settings";
export const dynamic = "force-dynamic";
export const metadata = { title: "Follow Us" };
export default async function FollowUs() {
  const s = await getSettings();
  const cards = [
    ["▶️", "YouTube", "Watch our crafting tutorials and behind-the-scenes videos.", s.youtube, "#fbd0d0"],
    ["📸", "Instagram", "Daily cuteness, new arrivals and customer favourites.", s.instagram, "var(--pink)"],
    ["👍", "Facebook", "Join our community and catch every update.", s.facebook, "var(--lav)"],
    ["📌", "Pinterest", "Save our boards for craft and gifting inspiration.", s.pinterest, "var(--peach)"],
    ["🛍️", "Meesho", "Shop our handmade creations and order right from Meesho.", s.meesho, "var(--sage)"],
  ];
  return (
    <>
      <div className="pagehead"><h1>Find Your Daily Dose of Cuteness!</h1></div>
      <div className="wrap section"><div className="scards">
        {cards.map(([i, n, d, u, bg]) => (
          <div className="scard" key={n}><div className="ic" style={{ background: bg }}>{i}</div><h3>{n}</h3><p>{d}</p>
            <a className="btn" href={u} target="_blank" rel="noopener noreferrer">{n === "Meesho" ? "Shop on Meesho" : "Follow Us"}</a></div>))}
      </div></div>
    </>
  );
}
