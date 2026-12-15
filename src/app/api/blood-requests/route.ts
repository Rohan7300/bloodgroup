import { NextResponse } from "next/server";
import { getClientIp, hitRateLimit } from "@/lib/rateLimit";
import { getDatabase } from "@/lib/mongodb";
import { isSameOrigin } from "@/lib/adminAuth";
import { publicBloodNeedSchema } from "@/lib/validation";

export async function POST(request: Request) {
  if (!isSameOrigin(request)) return NextResponse.json({ error: "Origin not allowed" }, { status: 403 });
  if (!(await hitRateLimit(`public-blood-request:${getClientIp(request)}`, 5, 60 * 60 * 1000))) {
    return NextResponse.json({ error: "Too many requests from your network. Please try again later." }, { status: 429 });
  }
  let body: unknown;
  try { body = await request.json(); } catch { return NextResponse.json({ error: "Invalid request" }, { status: 400 }); }
  const parsed = publicBloodNeedSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "Please check the request details", fields: parsed.error.flatten().fieldErrors }, { status: 400 });

  try {
    const db = await getDatabase();
    const result = await db.collection("bloodRequests").insertOne({
      requestType: "PUBLIC",
      requesterNamePrivate: parsed.data.requesterName,
      requesterMobilePrivate: parsed.data.requesterMobile,
      publicContactNumber: parsed.data.contactShareConsent ? parsed.data.requesterMobile : null,
      contactShareConsent: true,
      hospitalName: parsed.data.hospitalName,
      hospitalLocation: parsed.data.location,
      hospitalAddressPrivate: parsed.data.addressPrivate,
      state: "Uttarakhand",
      district: parsed.data.district,
      patientNamePrivate: parsed.data.patientNamePrivate || null,
      bloodGroup: parsed.data.bloodGroup,
      unitsRequired: parsed.data.unitsRequired,
      reasonPrivate: parsed.data.reasonPrivate,
      urgency: parsed.data.urgency,
      requiredDate: parsed.data.requiredDate,
      status: "PENDING_APPROVAL",
      createdBy: "PUBLIC_USER",
      createdAt: new Date(),
      updatedAt: new Date(),
    });
    await db.collection("auditLogs").insertOne({ action: "PUBLIC_BLOOD_REQUEST_SUBMITTED", entityType: "bloodRequest", entityId: String(result.insertedId), createdAt: new Date() });
    return NextResponse.json({ message: "Your blood request has been sent to the Blood-Bank admin team for review.", requestId: String(result.insertedId) }, { status: 201 });
  } catch (error) {
    console.error("Public blood request failed", error);
    return NextResponse.json({ error: "Could not submit request. Please try again." }, { status: 503 });
  }
}
