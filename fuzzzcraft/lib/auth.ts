import { SignJWT, jwtVerify } from "jose";
const key = () => new TextEncoder().encode(process.env.AUTH_SECRET || "dev-secret-change-me-dev-secret-change-me");
export const COOKIE = "fz_admin";
export const signToken = (email: string) =>
  new SignJWT({ email }).setProtectedHeader({ alg: "HS256" }).setExpirationTime("7d").sign(key());
export async function verifyToken(t?: string) {
  if (!t) return false;
  try { await jwtVerify(t, key()); return true; } catch { return false; }
}
