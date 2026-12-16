import { ObjectId } from "mongodb";
import { NextResponse } from "next/server";
import { getDatabase } from "@/lib/mongodb";
import { isSameOrigin } from "@/lib/adminAuth";
import { geographicFilter, getAdminAccess, isWithinAdminScope } from "@/lib/adminScope";

export async function GET() {
  try {
    const access = await getAdminAccess();
    if (!access) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    const organizations = await (await getDatabase()).collection("organizations").find(geographicFilter(access)).sort({ createdAt: -1 }).limit(500).toArray();
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    return NextResponse.json({ organizations: organizations.map(({ passwordHash: _passwordHash, ...org }) => ({ ...org, _id: String(org._id) })) });
  } catch { return NextResponse.json({ error: "Service unavailable" }, { status: 503 }); }
}

export async function PATCH(request: Request) {
  if (!isSameOrigin(request)) return NextResponse.json({ error: "Origin not allowed" }, { status: 403 });
  let body: { organizationId?: unknown; action?: unknown };
  try { body = await request.json(); } catch { return NextResponse.json({ error: "Invalid request" }, { status: 400 }); }
  if (typeof body.organizationId !== "string" || !ObjectId.isValid(body.organizationId) || !["APPROVE", "REJECT", "SUSPEND", "REACTIVATE"].includes(String(body.action))) {
    return NextResponse.json({ error: "Organization ID and a valid action are required" }, { status: 400 });
  }

  try {
    const access = await getAdminAccess();
    if (!access) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    const db = await getDatabase();
    const organization = await db.collection("organizations").findOne({ _id: new ObjectId(body.organizationId) });
    if (!organization || !isWithinAdminScope(access, organization.state, organization.district)) return NextResponse.json({ error: "Organization is outside your assigned region" }, { status: 404 });
    const transitions = {
      APPROVE: { status: "ACTIVE", verificationStatus: "APPROVED" },
      REJECT: { status: "REJECTED", verificationStatus: "REJECTED" },
      SUSPEND: { status: "SUSPENDED" },
      REACTIVATE: { status: "ACTIVE" },
    } as const;
    const action = body.action as keyof typeof transitions;
    const result = await db.collection("organizations").updateOne(
      { _id: new ObjectId(body.organizationId) },
      { $set: { ...transitions[action], updatedAt: new Date(), reviewedBy: String(access.session.adminId) } },
    );
    if (!result.matchedCount) return NextResponse.json({ error: "Organization not found" }, { status: 404 });
    await db.collection("auditLogs").insertOne({
      adminId: String(access.session.adminId),
      action: `PARTNER_${action}`,
      entityType: "organization",
      entityId: body.organizationId,
      createdAt: new Date(),
    });
    return NextResponse.json({ message: `Organization ${action.toLowerCase()}d` });
  } catch { return NextResponse.json({ error: "Service unavailable" }, { status: 503 }); }
}
