import "./globals.css";
import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
export const metadata: Metadata = {
  title: { default: "FuzzzCraft – Handmade Pipe Cleaner Creations", template: "%s | FuzzzCraft" },
  description: "Handmade pipe-cleaner flowers, bouquets, keychains, wall decor and gifts. Little things, handmade with love.",
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;700&family=Fredoka:wght@500;600&display=swap" rel="stylesheet" />
      </head>
      <body><Nav /><main>{children}</main><Footer /></body>
    </html>
  );
}
