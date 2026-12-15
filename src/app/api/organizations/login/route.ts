import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";
import { getDatabase } from "@/lib/mongodb";
import { isSameOrigin } from "@/lib/adminAuth";
import { createOrganizationSession, ORGANIZATION_SESSION_COOKIE } from "@/lib/organizationAuth";

export async function POST(request: Request) {
  if (!isSameOrigin(request)) return NextResponse.json({ error: "Origin not allowed" }, { status: 403 });
  let body: { email?: unknown; password?: unknown };
  try { body = await request.json(); } catch { return NextResponse.json({ error: "Invalid request" }, { status: 400 }); }
  if (typeof body.email !== "string" || typeof body.password !== "string") return NextResponse.json({ error: "Email and password are required" }, { status: 400 });

  try {
    const db = await getDatabase();
    const organization = await db.collection("organizations").findOne({ email: body.email.trim().toLowerCase() });
    if (!organization || typeof organization.passwordHash !== "string" || !(await bcrypt.compare(body.password, organization.passwordHash))) {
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
