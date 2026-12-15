import { ObjectId } from "mongodb";
import { NextResponse } from "next/server";
import { getDatabase } from "@/lib/mongodb";
import { getOrganizationSession } from "@/lib/organizationAuth";
import { hospitalBloodRequestSchema } from "@/lib/validation";
import { isSameOrigin } from "@/lib/adminAuth";

export async function GET() {
  try {
    const data = await getOrganizationSession("HOSPITAL");
    if (!data) return NextResponse.json({ error: "Approved hospital access required" }, { status: 401 });
    const requests = await (await getDatabase()).collection("bloodRequests")
      .find({ organizationId: String(data.organization._id) })
      .project({ patientNamePrivate: 0, reasonPrivate: 0 })
      .sort({ createdAt: -1 }).limit(100).toArray();
    return NextResponse.json({ requests: requests.map((request) => ({ ...request, _id: String(request._id) })) });
  } catch { return NextResponse.json({ error: "Service unavailable" }, { status: 503 }); }
}

export async function POST(request: Request) {
  if (!isSameOrigin(request)) return NextResponse.json({ error: "Origin not allowed" }, { status: 403 });
  const data = await getOrganizationSession("HOSPITAL");
  if (!data) return NextResponse.json({ error: "Approved hospital access required" }, { status: 401 });

  let body: unknown;
  try { body = await request.json(); } catch { return NextResponse.json({ error: "Invalid request" }, { status: 400 }); }
  const parsed = hospitalBloodRequestSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "Please check the request fields", fields: parsed.error.flatten().fieldErrors }, { status: 400 });

  try {
    const org = data.organization;
    const db = await getDatabase();
    const result = await db.collection("bloodRequests").insertOne({
      requestType: "HOSPITAL",
      organizationId: String(org._id),
      hospitalName: org.name,
      hospitalLocation: parsed.data.location,
      hospitalAddress: parsed.data.address,
      state: org.state,
      district: org.district,
      bloodGroup: parsed.data.bloodGroup,
      unitsRequired: parsed.data.unitsRequired,
      urgency: parsed.data.urgency,
      requiredDate: parsed.data.requiredDate,
      publicContactNumber: parsed.data.publicContactNumber,
      patientNamePrivate: parsed.data.patientNamePrivate || null,
      reasonPrivate: parsed.data.reason,
      status: "PENDING_APPROVAL",
      createdBy: String(org._id),
      createdAt: new Date(),
      updatedAt: new Date(),
    });
    await db.collection("auditLogs").insertOne({
      actorOrganizationId: String(org._id),
      action: "CREATE_BLOOD_REQUEST",
      entityType: "bloodRequest",
      entityId: String(result.insertedId),
      createdAt: new Date(),
    });
    return NextResponse.json({ message: "Blood requirement submitted for administrator review", requestId: String(result.insertedId) }, { status: 201 });
  } catch { return NextResponse.json({ error: "Could not save request" }, { status: 503 }); }
}

export async function PATCH(request: Request) {
  if (!isSameOrigin(request)) return NextResponse.json({ error: "Origin not allowed" }, { status: 403 });
  const access = await getOrganizationSession("HOSPITAL");
  if (!access) return NextResponse.json({ error: "Approved hospital access required" }, { status: 401 });
  let body: { requestId?: unknown; action?: unknown };
  try { body = await request.json(); } catch { return NextResponse.json({ error: "Invalid request" }, { status: 400 }); }
  if (typeof body.requestId !== "string" || !ObjectId.isValid(body.requestId) || body.action !== "CANCEL") {
    return NextResponse.json({ error: "Request ID and valid action are required" }, { status: 400 });
  }
  const db = await getDatabase();
  const result = await db.collection("bloodRequests").updateOne(
    { _id: new ObjectId(body.requestId), organizationId: String(access.organization._id), status: { $in: ["PENDING_APPROVAL", "PUBLISHED"] } },
    { $set: { status: "CANCELLED", updatedAt: new Date() } },
  );
  if (!result.matchedCount) return NextResponse.json({ error: "Request not found or cannot be cancelled" }, { status: 404 });
  await db.collection("auditLogs").insertOne({ actorOrganizationId: String(access.organization._id), action: "CANCEL_BLOOD_REQUEST", entityType: "bloodRequest", entityId: body.requestId, createdAt: new Date() });
  return NextResponse.json({ message: "Blood request cancelled" });
}
