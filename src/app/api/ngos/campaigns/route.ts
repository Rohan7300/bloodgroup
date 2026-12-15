import { ObjectId } from "mongodb";
import { NextResponse } from "next/server";
import { getDatabase } from "@/lib/mongodb";
import { getOrganizationSession } from "@/lib/organizationAuth";
import { ngoCampaignSchema } from "@/lib/validation";
import { isSameOrigin } from "@/lib/adminAuth";

export async function GET() {
  const access = await getOrganizationSession("NGO");
  if (!access) return NextResponse.json({ error: "Approved NGO access required" }, { status: 401 });
  const campaigns = await (await getDatabase()).collection("campaigns").find({ organizationId: String(access.organization._id) }).sort({ createdAt: -1 }).limit(200).toArray();
  const db = await getDatabase();
  const withCounts = await Promise.all(campaigns.map(async (item) => ({
    ...item,
    _id: String(item._id),
    registrationCount: await db.collection("campaignRegistrations").countDocuments({ campaignId: String(item._id), organizationId: String(access.organization._id) }),
  })));
  return NextResponse.json({ campaigns: withCounts });
}

export async function POST(request: Request) {
  if (!isSameOrigin(request)) return NextResponse.json({ error: "Origin not allowed" }, { status: 403 });
  const access = await getOrganizationSession("NGO");
  if (!access) return NextResponse.json({ error: "Approved NGO access required" }, { status: 401 });
  let body: unknown;
  try { body = await request.json(); } catch { return NextResponse.json({ error: "Invalid request" }, { status: 400 }); }
  const parsed = ngoCampaignSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "Please check campaign fields", fields: parsed.error.flatten().fieldErrors }, { status: 400 });

  const organization = access.organization;
  const result = await (await getDatabase()).collection("campaigns").insertOne({
    ...parsed.data,
    organizationId: String(organization._id),
    organizationName: organization.name,
    organizationType: "NGO",
    state: organization.state,
    district: organization.district,
    status: "PENDING_APPROVAL",
    createdAt: new Date(),
    updatedAt: new Date(),
  });
  return NextResponse.json({ id: String(result.insertedId), message: "Campaign submitted for administrator review" }, { status: 201 });
}

export async function PATCH(request: Request) {
  if (!isSameOrigin(request)) return NextResponse.json({ error: "Origin not allowed" }, { status: 403 });
  const access = await getOrganizationSession("NGO");
  if (!access) return NextResponse.json({ error: "Approved NGO access required" }, { status: 401 });
  let body: { campaignId?: unknown; action?: unknown };
  try { body = await request.json(); } catch { return NextResponse.json({ error: "Invalid request" }, { status: 400 }); }
  if (typeof body.campaignId !== "string" || !ObjectId.isValid(body.campaignId) || body.action !== "CANCEL") return NextResponse.json({ error: "Campaign ID and valid action are required" }, { status: 400 });
  const result = await (await getDatabase()).collection("campaigns").updateOne(
    { _id: new ObjectId(body.campaignId), organizationId: String(access.organization._id), status: { $in: ["DRAFT", "PENDING_APPROVAL", "PUBLISHED", "SCHEDULED"] } },
    { $set: { status: "CANCELLED", updatedAt: new Date() } },
  );
  if (!result.matchedCount) return NextResponse.json({ error: "Campaign not found or cannot be cancelled" }, { status: 404 });
  return NextResponse.json({ message: "Campaign cancelled" });
}
