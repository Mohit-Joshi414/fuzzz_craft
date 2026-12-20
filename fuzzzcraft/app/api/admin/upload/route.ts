import { NextResponse } from "next/server";
import { writeFile } from "fs/promises";
import path from "path";
import { v2 as cloudinary } from "cloudinary";
export async function POST(req: Request) {
  try {
    const file = (await req.formData()).get("file") as File | null;
    if (!file || !file.type.startsWith("image/")) return NextResponse.json({ error: "Please choose an image file." }, { status: 400 });
    if (file.size > 8 * 1024 * 1024) return NextResponse.json({ error: "Image must be under 8 MB." }, { status: 400 });
    const buf = Buffer.from(await file.arrayBuffer());
    if (process.env.CLOUDINARY_URL) {
      const url: string = await new Promise((ok, fail) =>
        cloudinary.uploader.upload_stream({ folder: "fuzzzcraft", transformation: [{ width: 1200, crop: "limit", quality: "auto", fetch_format: "auto" }] },
          (err, r) => (err || !r ? fail(err) : ok(r.secure_url))).end(buf));
      return NextResponse.json({ url });
    }
    const name = `${Date.now()}-${file.name.replace(/[^a-z0-9.]/gi, "_")}`;
    await writeFile(path.join(process.cwd(), "public", "uploads", name), buf);
    return NextResponse.json({ url: `/uploads/${name}` });
  } catch { return NextResponse.json({ error: "Upload failed." }, { status: 500 }); }
}
