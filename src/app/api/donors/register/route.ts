import { NextResponse } from "next/server";
import { donorSchema } from "@/lib/validation";
import { getDatabase } from "@/lib/mongodb";
import { notifyDonor } from "@/lib/notifications";
import { getClientIp, hitRateLimit } from "@/lib/rateLimit";
import { districtForCity } from "@/lib/adminScope";

export async function POST(request: Request) {
  let body: unknown;
  try { body = await request.json(); } catch { return NextResponse.json({ error: "Invalid request body" }, { status: 400 }); }

  const normalizedBody = typeof body === "object" && body !== null
    ? { ...(body as Record<string, unknown>), alternateNumber: ((body as Record<string, unknown>).alternateNumber as string || "") .trim() || undefined }
    : body;
  const result = donorSchema.safeParse(normalizedBody);
  if (!result.success) return NextResponse.json({ error: "Please check the highlighted fields", fields: result.error.flatten().fieldErrors }, { status: 400 });

  try {
    if (!(await hitRateLimit(`register:${getClientIp(request)}`, 10, 60 * 60 * 1000))) {
      return NextResponse.json({ error: "Too many registrations from your network. Please try again later." }, { status: 429 });
    }
    const db = await getDatabase();
    const duplicate = await db.collection("donors").findOne({ $or: [{ mobileNumber: result.data.mobileNumber }, { email: result.data.email.toLowerCase() }] });
    // Same response as a new registration so the form cannot be used to find out who is already registered.
    if (duplicate) return NextResponse.json({ message: "Registration received. An administrator will review and approve your record." }, { status: 201 });

    await db.collection("donors").insertOne({ ...result.data, email: result.data.email.toLowerCase(), state: "Uttarakhand", district: districtForCity(result.data.city), status: "PENDING", declarationAccepted: true, createdAt: new Date(), updatedAt: new Date() });
    const notificationResults = await notifyDonor({ name: result.data.fullName, mobileNumber: result.data.mobileNumber, email: result.data.email, type: "registration" });
    await db.collection("notificationLogs").insertOne({ donorEmail: result.data.email, donorMobile: result.data.mobileNumber, type: "registration", results: notificationResults, createdAt: new Date() });
    return NextResponse.json({ message: "Registration received. An administrator will review and approve your record." }, { status: 201 });
  } catch (error) {
    console.error("Donor registration failed", error);
    return NextResponse.json({ error: "Database connection failed. Please try again." }, { status: 503 });
  }
}
