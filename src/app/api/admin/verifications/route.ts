import { ObjectId } from "mongodb";
import { NextResponse } from "next/server";
import { getDatabase } from "@/lib/mongodb";
import { isSameOrigin } from "@/lib/adminAuth";
import { donorGeographicFilter, getAdminAccess, isWithinAdminScope } from "@/lib/adminScope";

const actions = ["VERIFY", "REJECT", "REQUEST_INFO", "SUSPEND", "RESTORE"] as const;
type Action = (typeof actions)[number];

export async function GET() {
  const access = await getAdminAccess();
  if (!access) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const donors = await (await getDatabase()).collection("donors").find(donorGeographicFilter(access)).project({ fullName: 1, bloodGroup: 1, state: 1, city: 1, district: 1, createdAt: 1, verificationLevel: 1, verificationStatus: 1 }).sort({ createdAt: -1 }).limit(500).toArray();
  return NextResponse.json({ donors: donors.map((donor) => ({ ...donor, _id: String(donor._id), verificationLevel: donor.verificationLevel || "REGISTERED", verificationStatus: donor.verificationStatus || "PENDING" })) });
}

export async function PATCH(request: Request) {
  if (!isSameOrigin(request)) return NextResponse.json({ error: "Origin not allowed" }, { status: 403 });
  const access = await getAdminAccess();
  if (!access) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  let body: { donorId?: unknown; action?: unknown; reason?: unknown };
  try { body = await request.json(); } catch { return NextResponse.json({ error: "Invalid request" }, { status: 400 }); }
  if (typeof body.donorId !== "string" || !ObjectId.isValid(body.donorId) || !actions.includes(body.action as Action)) {
    return NextResponse.json({ error: "Donor ID and valid verification action are required" }, { status: 400 });
  }
  const action = body.action as Action;
  const nextStatus: Record<Action, string> = { VERIFY: "ADMIN_VERIFIED", REJECT: "REJECTED", REQUEST_INFO: "INFO_REQUESTED", SUSPEND: "SUSPENDED", RESTORE: "PENDING" };
  const nextLevel = action === "VERIFY" ? "ADMIN_VERIFIED" : action === "RESTORE" ? "REGISTERED" : undefined;
  const db = await getDatabase();
  const donorId = new ObjectId(body.donorId);
  const donor = await db.collection("donors").findOne({ _id: donorId }, { projection: { verificationStatus: 1, verificationLevel: 1 } });
  if (!donor) return NextResponse.json({ error: "Donor not found" }, { status: 404 });
  const donorLocation = await db.collection("donors").findOne({ _id: donorId }, { projection: { state: 1, district: 1, city: 1 } });
  if (!donorLocation || !isWithinAdminScope(access, donorLocation.state, donorLocation.district || donorLocation.city)) return NextResponse.json({ error: "Donor not found in your assigned region" }, { status: 404 });
  const reason = typeof body.reason === "string" ? body.reason.trim().slice(0, 500) : "";
  await db.collection("donors").updateOne({ _id: donorId }, { $set: { verificationStatus: nextStatus[action], ...(nextLevel ? { verificationLevel: nextLevel } : {}), updatedAt: new Date() } });
  await db.collection("donorVerificationHistory").insertOne({
    donorId: body.donorId,
    previousStatus: donor.verificationStatus || "PENDING",
    updatedStatus: nextStatus[action],
    previousLevel: donor.verificationLevel || "REGISTERED",
    updatedLevel: nextLevel || donor.verificationLevel || "REGISTERED",
    action,
    reason,
    adminId: String(access.session.adminId),
    createdAt: new Date(),
  });
  await db.collection("auditLogs").insertOne({ adminId: String(access.session.adminId), action: `DONOR_VERIFICATION_${action}`, recordId: body.donorId, createdAt: new Date() });
  return NextResponse.json({ message: `Donor verification ${action.toLowerCase().replaceAll("_", " ")}` });
}
