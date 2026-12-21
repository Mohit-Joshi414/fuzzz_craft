import "./globals.css";
import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { getCategories } from "@/lib/categories";
export const dynamic = "force-dynamic"; // menu & footer always reflect admin changes
export const metadata: Metadata = {
  title: { default: "FuzzzCraft – Handmade Pipe Cleaner Creations", template: "%s | FuzzzCraft" },
  description: "Handmade pipe-cleaner flowers, bouquets, crochet, resin art, keychains, wall decor and gifts. Little things, handmade with love.",
};
export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const cats = (await getCategories(true)).map(({ slug, label }) => ({ slug, label }));
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;700&family=Fredoka:wght@500;600&family=Pacifico&display=swap" rel="stylesheet" />
      </head>
      <body><Nav categories={cats} /><main>{children}</main><Footer /></body>
    </html>
  );
}
