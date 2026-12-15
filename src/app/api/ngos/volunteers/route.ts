import { ObjectId } from "mongodb";
import { NextResponse } from "next/server";
import { getDatabase } from "@/lib/mongodb";
import { getOrganizationSession } from "@/lib/organizationAuth";
import { ngoVolunteerSchema } from "@/lib/validation";
import { isSameOrigin } from "@/lib/adminAuth";

export async function GET() {
  const access = await getOrganizationSession("NGO");
  if (!access) return NextResponse.json({ error: "Approved NGO access required" }, { status: 401 });
  const volunteers = await (await getDatabase()).collection("volunteers").find({ organizationId: String(access.organization._id) }).sort({ createdAt: -1 }).limit(500).toArray();
  return NextResponse.json({ volunteers: volunteers.map((item) => ({ ...item, _id: String(item._id) })) });
}

export async function POST(request: Request) {
  if (!isSameOrigin(request)) return NextResponse.json({ error: "Origin not allowed" }, { status: 403 });
  const access = await getOrganizationSession("NGO");
  if (!access) return NextResponse.json({ error: "Approved NGO access required" }, { status: 401 });
  let body: unknown;
  try { body = await request.json(); } catch { return NextResponse.json({ error: "Invalid request" }, { status: 400 }); }
  const parsed = ngoVolunteerSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "Please check volunteer details", fields: parsed.error.flatten().fieldErrors }, { status: 400 });

  const db = await getDatabase();
  const duplicate = await db.collection("volunteers").findOne({ organizationId: String(access.organization._id), mobileNumber: parsed.data.mobileNumber });
  if (duplicate) return NextResponse.json({ error: "This volunteer is already listed by your organization" }, { status: 409 });
  const result = await db.collection("volunteers").insertOne({
    ...parsed.data,
    organizationId: String(access.organization._id),
    email: parsed.data.email?.toLowerCase() || "",
    bloodGroup: parsed.data.bloodGroup || null,
    status: "ACTIVE",
    createdAt: new Date(),
    updatedAt: new Date(),
  });
  return NextResponse.json({ id: String(result.insertedId), message: "Consenting volunteer added" }, { status: 201 });
}

export async function PATCH(request: Request) {
  if (!isSameOrigin(request)) return NextResponse.json({ error: "Origin not allowed" }, { status: 403 });
  const access = await getOrganizationSession("NGO");
  if (!access) return NextResponse.json({ error: "Approved NGO access required" }, { status: 401 });
  let body: { volunteerId?: unknown; status?: unknown };
  try { body = await request.json(); } catch { return NextResponse.json({ error: "Invalid request" }, { status: 400 }); }
  if (typeof body.volunteerId !== "string" || !ObjectId.isValid(body.volunteerId) || !["ACTIVE", "INACTIVE"].includes(String(body.status))) return NextResponse.json({ error: "Volunteer ID and valid status are required" }, { status: 400 });
  const result = await (await getDatabase()).collection("volunteers").updateOne(
    { _id: new ObjectId(body.volunteerId), organizationId: String(access.organization._id) },
    { $set: { status: body.status, updatedAt: new Date() } },
  );
  if (!result.matchedCount) return NextResponse.json({ error: "Volunteer not found in your organization" }, { status: 404 });
  return NextResponse.json({ message: `Volunteer marked ${String(body.status).toLowerCase()}` });
}
