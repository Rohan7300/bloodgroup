import crypto from "node:crypto";
import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";
import { getDatabase } from "@/lib/mongodb";
import { ADMIN_SESSION_COOKIE, ADMIN_SESSION_MS, hashToken, isSameOrigin } from "@/lib/adminAuth";
import { getClientIp, hitRateLimit } from "@/lib/rateLimit";

// Valid bcrypt hash of a random string. Compared when the username does not exist so timing does not reveal valid usernames.
const DUMMY_HASH = "$2b$12$UDbztVNQLzHCVX44fYh.Y.OLxBuNXKBNtq5DmILQfKMOpw7nPEK4i";
const WINDOW_MS = 15 * 60 * 1000;

function tooMany() {
  return NextResponse.json({ error: "Too many login attempts. Please try again in 15 minutes." }, { status: 429, headers: { "Retry-After": "900" } });
}

export async function POST(request: Request) {
  if (!isSameOrigin(request)) return NextResponse.json({ error: "Origin not allowed" }, { status: 403 });

  let body: unknown;
  try { body = await request.json(); } catch { return NextResponse.json({ error: "Invalid request" }, { status: 400 }); }
  const { username: rawUsername, password } = (body ?? {}) as { username?: unknown; password?: unknown };
  if (typeof rawUsername !== "string" || typeof password !== "string") {
    return NextResponse.json({ error: "Username and password are required" }, { status: 400 });
  }
  const username = rawUsername.trim().toLowerCase();
  if (!username || !password || username.length > 64 || password.length > 200) {
    return NextResponse.json({ error: "Invalid username or password" }, { status: 401 });
  }

  try {
    const ip = getClientIp(request);
    const allowed = await Promise.all([
      hitRateLimit(`login-ip-user:${ip}:${username}`, 5, WINDOW_MS),
      hitRateLimit(`login-ip:${ip}`, 30, WINDOW_MS),
      hitRateLimit(`login-user:${username}`, 60, WINDOW_MS),
    ]);
    if (allowed.includes(false)) return tooMany();

    const db = await getDatabase();
    const admin = await db.collection("admins").findOne({ username });
    const passwordOk = await bcrypt.compare(password, typeof admin?.passwordHash === "string" ? admin.passwordHash : DUMMY_HASH);
    if (!admin || !passwordOk) return NextResponse.json({ error: "Invalid username or password" }, { status: 401 });
    if (admin.status === "SUSPENDED") return NextResponse.json({ error: "This administrator account is suspended" }, { status: 403 });

    const token = crypto.randomBytes(32).toString("hex");
    await db.collection("adminSessions").insertOne({
      tokenHash: hashToken(token),
      adminId: String(admin._id),
      createdAt: new Date(),
      expiresAt: new Date(Date.now() + ADMIN_SESSION_MS),
    });
    const response = NextResponse.json({ message: "Login successful" });
    response.cookies.set(ADMIN_SESSION_COOKIE, token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      path: "/",
      maxAge: ADMIN_SESSION_MS / 1000,
    });
    return response;
  } catch (error) {
    console.error("Admin login failed", error);
    return NextResponse.json({ error: "Service unavailable. Please try again." }, { status: 503 });
  }
}
