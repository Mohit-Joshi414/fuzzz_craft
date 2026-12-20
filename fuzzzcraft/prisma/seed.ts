import { PrismaClient } from "@prisma/client";
const db = new PrismaClient();
const S = (img: string) => `/seed/${img}.svg`;
const items = [
  ["Blush Rose Bouquet", "bouquets", 450, "bouquet", ["Pink", "White"], "A dozen soft pink pipe-cleaner roses wrapped in kraft paper.", true, true, false, "30 cm tall", "2-3 days"],
  ["Sunshine Daisy Bunch", "bouquets", 320, "bouquet", ["Yellow", "White"], "Cheerful daisies that never wilt. Perfect for desks.", true, false, true, "25 cm tall", "1-2 days"],
  ["Lavender Dream Pot", "pots", 380, "pot", ["Purple", "Green"], "Tiny potted lavender sprigs in a hand-painted pot.", true, true, false, "15 cm tall", "2 days"],
  ["Mini Tulip Planter", "pots", 550, "pot", ["Pink", "Multicolour"], "Three tulips in a cute ceramic planter.", false, false, true, "18 cm tall", "2 days"],
  ["Bumble Bee Keychain", "keychains", 150, "keychain", ["Yellow"], "A fuzzy little bee to brighten your bag.", false, true, false, "6 cm", "1 day"],
  ["Cherry Blossom Keychain", "keychains", 180, "keychain", ["Pink", "Red"], "Tiny blossoms on a gold ring.", false, false, true, "7 cm", "1 day"],
  ["Rainbow Garden Wall Hanging", "wall-decor", 890, "wall", ["Multicolour"], "A colourful flower wall piece on a wooden hoop.", true, true, false, "30 cm hoop", "4-5 days"],
  ["Pastel Flower Frame", "wall-decor", 1250, "wall", ["Pink", "Purple"], "A framed pastel garden for a nursery or study wall.", false, false, true, "A4 frame", "5-6 days"],
  ["Sunflower Table Vase", "home-decor", 650, "home", ["Yellow", "Green"], "Big sunflowers in a glass vase. Brightens any shelf.", true, true, false, "35 cm tall", "3 days"],
  ["Cloud Coaster Set", "home-decor", 420, "home", ["Blue", "White"], "Set of four fluffy cloud coasters.", false, false, false, "10 cm each", "3 days"],
] as const;
async function main() {
  if ((await db.product.count()) > 0) return console.log("Products exist, skipping seed.");
  for (const [name, category, price, img, colors, description, featured, trending, isNew, dimensions, prepTime] of items) {
    await db.product.create({ data: {
      name, slug: name.toLowerCase().replace(/[^a-z0-9]+/g, "-"), category, price, description,
      images: JSON.stringify([S(img)]), primaryImage: S(img), colors: JSON.stringify(colors),
      dimensions, prepTime, featured, trending, isNew, customisable: true,
      tags: JSON.stringify(["handmade", "pipe cleaner", category]), views: Math.floor(Math.random() * 100),
    }});
  }
  console.log("Seeded sample products. Delete them from the admin panel anytime.");
}
main().finally(() => db.$disconnect());
