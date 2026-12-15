import { NextResponse } from "next/server";
import { getDatabase } from "@/lib/mongodb";
import { isSameOrigin } from "@/lib/adminAuth";
import { ORGANIZATION_SESSION_COOKIE } from "@/lib/organizationAuth";
import { cookies } from "next/headers";
import { hashToken } from "@/lib/adminAuth";

export async function POST(request: Request) {
  if (!isSameOrigin(request)) return NextResponse.json({ error: "Origin not allowed" }, { status: 403 });
  const store = await cookies();
  const token = store.get(ORGANIZATION_SESSION_COOKIE)?.value;
  if (token) {
    try { await (await getDatabase()).collection("organizationSessions").deleteOne({ tokenHash: hashToken(token) }); } catch { /* Expired sessions are rejected server-side. */ }
  }
  const response = NextResponse.json({ message: "Signed out" });
  response.cookies.delete(ORGANIZATION_SESSION_COOKIE);
  return response;
}
