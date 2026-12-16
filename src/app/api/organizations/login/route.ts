import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";
import { getDatabase } from "@/lib/mongodb";
import { isSameOrigin } from "@/lib/adminAuth";
import { getClientIp, hitRateLimit } from "@/lib/rateLimit";
import { createOrganizationSession, ORGANIZATION_SESSION_COOKIE } from "@/lib/organizationAuth";

// Valid bcrypt hash of a random string, compared when the email is unknown so timing does not reveal which emails are registered.
const DUMMY_HASH = "$2b$12$UDbztVNQLzHCVX44fYh.Y.OLxBuNXKBNtq5DmILQfKMOpw7nPEK4i";
const WINDOW_MS = 15 * 60 * 1000;

export async function POST(request: Request) {
  if (!isSameOrigin(request)) return NextResponse.json({ error: "Origin not allowed" }, { status: 403 });
  let body: { email?: unknown; password?: unknown };
  try { body = await request.json(); } catch { return NextResponse.json({ error: "Invalid request" }, { status: 400 }); }
  if (typeof body.email !== "string" || typeof body.password !== "string") return NextResponse.json({ error: "Email and password are required" }, { status: 400 });

  const email = body.email.trim().toLowerCase();
  if (!email || email.length > 120 || !body.password || body.password.length > 200) {
    return NextResponse.json({ error: "Invalid email or password" }, { status: 401 });
  }

  try {
    const ip = getClientIp(request);
    const allowed = await Promise.all([
      hitRateLimit(`org-login-ip-email:${ip}:${email}`, 5, WINDOW_MS),
      hitRateLimit(`org-login-ip:${ip}`, 30, WINDOW_MS),
    ]);
    if (allowed.includes(false)) {
      return NextResponse.json({ error: "Too many login attempts. Please try again in 15 minutes." }, { status: 429, headers: { "Retry-After": "900" } });
    }

    const db = await getDatabase();
    const organization = await db.collection("organizations").findOne({ email });
    const passwordOk = await bcrypt.compare(body.password, typeof organization?.passwordHash === "string" ? organization.passwordHash : DUMMY_HASH);
    if (!organization || !passwordOk) {
      return NextResponse.json({ error: "Invalid email or password" }, { status: 401 });
    }
    if (organization.status !== "ACTIVE" || organization.verificationStatus !== "APPROVED") {
      return NextResponse.json({ error: "Your organization application is awaiting approval or is not active" }, { status: 403 });
    }

    const token = await createOrganizationSession(String(organization._id));
    const response = NextResponse.json({ message: "Signed in", organizationType: organization.organizationType });
    response.cookies.set(ORGANIZATION_SESSION_COOKIE, token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      path: "/",
      maxAge: 8 * 60 * 60,
    });
    return response;
  } catch (error) {
    console.error("Organization login failed", error);
    return NextResponse.json({ error: "Service unavailable. Please try again." }, { status: 503 });
  }
}
