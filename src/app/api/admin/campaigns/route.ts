import { ObjectId } from "mongodb";
import { NextResponse } from "next/server";
import { getDatabase } from "@/lib/mongodb";
import { isSameOrigin } from "@/lib/adminAuth";
import { geographicFilter, getAdminAccess, isWithinAdminScope } from "@/lib/adminScope";

export async function GET() {
  const access = await getAdminAccess();
  if (!access) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const campaigns = await (await getDatabase()).collection("campaigns").find(geographicFilter(access)).sort({ createdAt: -1 }).limit(500).toArray();
  return NextResponse.json({ campaigns: campaigns.map((item) => ({ ...item, _id: String(item._id) })) });
}

export async function PATCH(request: Request) {
  if (!isSameOrigin(request)) return NextResponse.json({ error: "Origin not allowed" }, { status: 403 });
  const access = await getAdminAccess();
  if (!access) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  let body: { campaignId?: unknown; status?: unknown };
  try { body = await request.json(); } catch { return NextResponse.json({ error: "Invalid request" }, { status: 400 }); }
  if (typeof body.campaignId !== "string" || !ObjectId.isValid(body.campaignId) || !["PUBLISHED", "REJECTED", "CANCELLED"].includes(String(body.status))) {
    return NextResponse.json({ error: "Campaign ID and valid status are required" }, { status: 400 });
  }
  const db = await getDatabase();
  const currentCampaign = await db.collection("campaigns").findOne({ _id: new ObjectId(body.campaignId) });
  if (!currentCampaign || !isWithinAdminScope(access, currentCampaign.state, currentCampaign.district)) return NextResponse.json({ error: "Campaign not found in your assigned region" }, { status: 404 });
  const allowedCurrentStatuses = body.status === "CANCELLED"
    ? ["DRAFT", "PENDING_APPROVAL", "PUBLISHED", "SCHEDULED"]
    : ["PENDING_APPROVAL"];
  const result = await db.collection("campaigns").updateOne(
    { _id: new ObjectId(body.campaignId), status: { $in: allowedCurrentStatuses } },
    { $set: { status: body.status, reviewedBy: String(access.session.adminId), updatedAt: new Date() } },
  );
  if (!result.matchedCount) return NextResponse.json({ error: "Campaign not found or this status transition is not allowed" }, { status: 404 });
  await db.collection("auditLogs").insertOne({ adminId: String(access.session.adminId), action: `CAMPAIGN_${body.status}`, entityType: "campaign", entityId: body.campaignId, createdAt: new Date() });
  return NextResponse.json({ message: `Campaign ${String(body.status).toLowerCase()}` });
}
