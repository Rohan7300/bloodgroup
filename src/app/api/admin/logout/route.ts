import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { getDatabase } from "@/lib/mongodb";
import { ADMIN_SESSION_COOKIE, hashToken, isSameOrigin } from "@/lib/adminAuth";

export async function POST(request: Request) {
  if (!isSameOrigin(request)) return NextResponse.json({ error: "Origin not allowed" }, { status: 403 });

  const token = (await cookies()).get(ADMIN_SESSION_COOKIE)?.value;
  if (token && token.length <= 128) {
    try {
      await (await getDatabase()).collection("adminSessions").deleteOne({ tokenHash: hashToken(token) });
    } catch (error) {
      console.error("Admin logout failed", error);
    }
  }
  const response = NextResponse.json({ message: "Signed out" });
  response.cookies.set(ADMIN_SESSION_COOKIE, "", { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "strict", path: "/", maxAge: 0 });
  return response;
}
