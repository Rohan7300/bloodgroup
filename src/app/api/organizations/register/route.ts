import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";
import { getDatabase } from "@/lib/mongodb";
import { organizationApplicationSchema } from "@/lib/validation";
import { isSameOrigin } from "@/lib/adminAuth";
import { getClientIp, hitRateLimit } from "@/lib/rateLimit";

export async function POST(request: Request) {
  if (!isSameOrigin(request)) return NextResponse.json({ error: "Origin not allowed" }, { status: 403 });
  let body: unknown;
  try { body = await request.json(); } catch { return NextResponse.json({ error: "Invalid request" }, { status: 400 }); }
  const parsed = organizationApplicationSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "Please check the application fields", fields: parsed.error.flatten().fieldErrors }, { status: 400 });

  try {
    if (!(await hitRateLimit(`org-register:${getClientIp(request)}`, 5, 60 * 60 * 1000))) {
      return NextResponse.json({ error: "Too many applications from your network. Please try again later." }, { status: 429 });
    }
    const db = await getDatabase();
    const email = parsed.data.email.toLowerCase();
    const duplicate = await db.collection("organizations").findOne({
      $or: [{ email }, { registrationNumber: parsed.data.registrationNumber }],
    });
    if (duplicate) return NextResponse.json({ error: "An organization with this email or registration number already applied" }, { status: 409 });

    const { password, ...profile } = parsed.data;
    await db.collection("organizations").insertOne({
      ...profile,
      email,
      passwordHash: await bcrypt.hash(password, 12),
      status: "PENDING",
      verificationStatus: "PENDING",
      createdAt: new Date(),
      updatedAt: new Date(),
    });
    return NextResponse.json({ message: "Application received. An administrator must approve your organization before portal access is enabled." }, { status: 201 });
  } catch (error) {
    console.error("Organization application failed", error);
    return NextResponse.json({ error: "Service unavailable. Please try again." }, { status: 503 });
  }
}
