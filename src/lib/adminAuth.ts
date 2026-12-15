import crypto from "node:crypto";
import { cookies } from "next/headers";
import { getDatabase } from "@/lib/mongodb";

export const ADMIN_SESSION_COOKIE = "blood_admin_session";
export const ADMIN_SESSION_MS = 8 * 60 * 60 * 1000;

/** Session tokens are stored hashed, so a database leak does not leak usable sessions. */
export function hashToken(token: string): string {
  return crypto.createHash("sha256").update(token).digest("hex");
}

export async function getAdminSession() {
  const token = (await cookies()).get(ADMIN_SESSION_COOKIE)?.value;
  if (!token || token.length > 128) return null;
  const db = await getDatabase();
  return db.collection("adminSessions").findOne({ tokenHash: hashToken(token), expiresAt: { $gt: new Date() } });
}

/** Rejects cross-site state-changing requests. Browsers always send Origin on fetch() POST/PATCH/DELETE. */
export function isSameOrigin(request: Request): boolean {
  const origin = request.headers.get("origin");
  if (!origin) return true;
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}
