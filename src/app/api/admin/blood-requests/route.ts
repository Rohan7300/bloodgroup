import { ObjectId } from "mongodb";
import { NextResponse } from "next/server";
import { getDatabase } from "@/lib/mongodb";
import { isSameOrigin } from "@/lib/adminAuth";
import { geographicFilter, getAdminAccess, isWithinAdminScope } from "@/lib/adminScope";

export async function GET() {
  const access = await getAdminAccess();
  if (!access) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  try {
    const requests = await (await getDatabase()).collection("bloodRequests").find(geographicFilter(access))
      .sort({ createdAt: -1 }).limit(500).toArray();
    return NextResponse.json({ requests: requests.map((item) => ({ ...item, _id: String(item._id) })) });
  } catch { return NextResponse.json({ error: "Service unavailable" }, { status: 503 }); }
}

export async function PATCH(request: Request) {
  if (!isSameOrigin(request)) return NextResponse.json({ error: "Origin not allowed" }, { status: 403 });
  let body: { requestId?: unknown; status?: unknown };
  try { body = await request.json(); } catch { return NextResponse.json({ error: "Invalid request" }, { status: 400 }); }
  const allowed = ["PUBLISHED", "REJECTED", "CANCELLED", "FULFILLED"];
  if (typeof body.requestId !== "string" || !ObjectId.isValid(body.requestId) || !allowed.includes(String(body.status))) {
    return NextResponse.json({ error: "Request ID and valid status are required" }, { status: 400 });
  }
  const access = await getAdminAccess();
  if (!access) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const db = await getDatabase();
    const currentRequest = await db.collection("bloodRequests").findOne({ _id: new ObjectId(body.requestId) });
    if (!currentRequest || !isWithinAdminScope(access, currentRequest.state, currentRequest.district)) return NextResponse.json({ error: "Request not found in your assigned region" }, { status: 404 });
    const currentStatuses = body.status === "PUBLISHED" || body.status === "REJECTED"
      ? ["PENDING_APPROVAL"]
      : body.status === "FULFILLED"
        ? ["PUBLISHED"]
        : ["PENDING_APPROVAL", "PUBLISHED"];
    if (!(body.status === "PUBLISHED" && currentRequest.status === "PUBLISHED")) {
      const result = await db.collection("bloodRequests").updateOne(
        { _id: new ObjectId(body.requestId), status: { $in: currentStatuses } },
        { $set: { status: body.status, reviewedBy: String(access.session.adminId), updatedAt: new Date() } },
      );
      if (!result.matchedCount) return NextResponse.json({ error: "Blood request not found or this status transition is not allowed" }, { status: 404 });
    }

    let queuedRecipients = 0;
    let publicNotificationId: string | null = null;
    if (body.status === "PUBLISHED" && currentRequest.requestType === "PUBLIC") {
      const publicContact = currentRequest.contactShareConsent && currentRequest.publicContactNumber ? ` Coordinator: +91 ${currentRequest.publicContactNumber}.` : " Contact the hospital through its official channels.";
      const description = `An approved blood requirement is reported at ${currentRequest.hospitalName}, ${currentRequest.hospitalLocation}, ${currentRequest.district}, Uttarakhand. Blood group: ${currentRequest.bloodGroup}. Units: ${currentRequest.unitsRequired}. Urgency: ${currentRequest.urgency}. Required by: ${currentRequest.requiredDate}.${publicContact} Patient identity, full address, and private medical details are withheld. Blood group alone does not confirm transfusion compatibility; follow hospital and licensed blood-centre guidance.`;
      const notificationCollection = db.collection("notifications");
      await notificationCollection.createIndex({ relatedRequestId: 1 }, { unique: true, sparse: true });
      const notice = await notificationCollection.findOneAndUpdate(
        { relatedRequestId: body.requestId },
        { $setOnInsert: { title: `Blood needed: ${currentRequest.bloodGroup} in ${currentRequest.district}`, category: "IMPORTANT_UPDATE", description, targetType: "PUBLIC", visibility: "PUBLIC", channels: ["IN_APP"], relatedRequestId: body.requestId, status: "PUBLISHED", createdBy: String(access.session.adminId), createdAt: new Date(), publishedAt: new Date(), expiresAt: currentRequest.requiredDate } },
        { upsert: true, returnDocument: "after" },
      );
      const noticeId = String(notice?._id);
      publicNotificationId = noticeId;
      const districtCities: Record<string, string[]> = { "Pauri Garhwal": ["Pauri"], "Tehri Garhwal": ["Tehri"], "Nainital": ["Nainital", "Haldwani"], "Haridwar": ["Haridwar", "Roorkee"], "Dehradun": ["Dehradun", "Rishikesh"] };
      const nearbyCities = districtCities[String(currentRequest.district)] || [String(currentRequest.district)];
      const matchingDonors = await db.collection("donors").find({ state: currentRequest.state, bloodGroup: currentRequest.bloodGroup, status: "APPROVED", "notificationPreferences.inApp": true, "notificationPreferences.emergencyAlerts": true }).project({ _id: 1, city: 1, district: 1 }).limit(10000).toArray();
      const eligibleDonors = matchingDonors.filter((donor) => donor.district === currentRequest.district || nearbyCities.includes(String(donor.city)));
      const jobs = eligibleDonors.map((donor) => ({ notificationId: noticeId, donorId: String(donor._id), channel: "IN_APP", idempotencyKey: `${noticeId}:${donor._id}:IN_APP`, status: "READY", createdAt: new Date() }));
      if (jobs.length) {
        const queue = db.collection("notificationJobs");
        await queue.createIndex({ idempotencyKey: 1 }, { unique: true });
        try { await queue.insertMany(jobs, { ordered: false }); } catch (error) {
          if (!(typeof error === "object" && error !== null && "code" in error && error.code === 11000)) throw error;
        }
      }
      queuedRecipients = eligibleDonors.length;
    }
    await db.collection("auditLogs").insertOne({
      adminId: String(access.session.adminId), action: `BLOOD_REQUEST_${body.status}`,
      entityType: "bloodRequest", entityId: body.requestId, createdAt: new Date(),
    });
    return NextResponse.json({ message: `Blood request ${String(body.status).toLowerCase()}`, queuedRecipients, publicNotificationId });
  } catch { return NextResponse.json({ error: "Service unavailable" }, { status: 503 }); }
}
