import { NextRequest, NextResponse } from "next/server";
import { verifyToken, COOKIE } from "./lib/auth";
export async function middleware(req: NextRequest) {
  const p = req.nextUrl.pathname;
  if (p === "/admin/login" || p === "/api/admin/login") return NextResponse.next();
  if (await verifyToken(req.cookies.get(COOKIE)?.value)) return NextResponse.next();
  if (p.startsWith("/api/")) return NextResponse.json({ error: "Unauthorised" }, { status: 401 });
  return NextResponse.redirect(new URL("/admin/login", req.url));
}
export const config = { matcher: ["/admin/:path*", "/api/admin/:path*"] };
