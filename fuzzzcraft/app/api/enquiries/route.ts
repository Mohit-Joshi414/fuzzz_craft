import { NextResponse } from "next/server";
import { db } from "@/lib/db";
export async function POST(req: Request) {
  try {
    const b = await req.json();
    const name = String(b.name || "").trim(), email = String(b.email || "").trim(), message = String(b.message || "").trim();
    if (name.length < 2) return NextResponse.json({ error: "Please enter your name." }, { status: 400 });
    if (!/^\S+@\S+\.\S+$/.test(email)) return NextResponse.json({ error: "Please enter a valid email." }, { status: 400 });
    if (message.length < 5) return NextResponse.json({ error: "Please write a short message." }, { status: 400 });
    const phone = String(b.phone || "").trim();
    if (phone && !/^[+\d\s-]{7,15}$/.test(phone)) return NextResponse.json({ error: "Enter a valid phone number." }, { status: 400 });
    await db.enquiry.create({ data: { name, email, phone, message, product: String(b.product || "") } });
    return NextResponse.json({ ok: true });
  } catch { return NextResponse.json({ error: "Something went wrong. Please try again." }, { status: 500 }); }
}
