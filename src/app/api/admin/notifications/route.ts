import { ObjectId } from "mongodb";
import { NextResponse } from "next/server";
import { isSameOrigin } from "@/lib/adminAuth";
import { getDatabase } from "@/lib/mongodb";
import { notificationSchema } from "@/lib/validation";
import { getAdminAccess } from "@/lib/adminScope";

export async function GET() {
  const access = await getAdminAccess();
  if (!access) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  try {
    const db = await getDatabase();
    const filter = access.isMainAdmin
      ? {}
      : { createdBy: String(access.session.adminId), targetType: "DISTRICT", district: { $in: access.assignedDistricts } };
    const notifications = await db.collection("notifications").find(filter).sort({ createdAt: -1 }).limit(200).toArray();
    const jobs = await db.collection("notificationJobs").aggregate([
      { $group: { _id: "$status", count: { $sum: 1 } } },
    ]).toArray();
    return NextResponse.json({ notifications: notifications.map((item) => ({ ...item, _id: String(item._id) })), deliveryQueue: jobs, adminScope: { isMainAdmin: access.isMainAdmin, districts: access.assignedDistricts } });
  } catch { return NextResponse.json({ error: "Could not load notifications" }, { status: 503 }); }
}

export async function POST(request: Request) {
  if (!isSameOrigin(request)) return NextResponse.json({ error: "Origin not allowed" }, { status: 403 });
  const access = await getAdminAccess();
  if (!access) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  let body: unknown;
  try { body = await request.json(); } catch { return NextResponse.json({ error: "Invalid request" }, { status: 400 }); }
  const parsed = notificationSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "Please check the notification fields", fields: parsed.error.flatten().fieldErrors }, { status: 400 });
  if (!access.isMainAdmin && (parsed.data.targetType !== "DISTRICT" || !access.assignedDistricts.includes(parsed.data.district || ""))) {
    return NextResponse.json({ error: "Regional admins may only target their assigned districts" }, { status: 403 });
  }

  try {
    const db = await getDatabase();
    const result = await db.collection("notifications").insertOne({
      ...parsed.data,
      visibility: parsed.data.targetType === "PUBLIC" ? "PUBLIC" : "TARGETED",
      status: "DRAFT",
      createdBy: String(access.session.adminId),
      createdAt: new Date(),
      updatedAt: new Date(),
    });
    return NextResponse.json({ id: String(result.insertedId), message: "Notification draft saved" }, { status: 201 });
  } catch { return NextResponse.json({ error: "Could not save notification" }, { status: 503 }); }
}

export async function PATCH(request: Request) {
  if (!isSameOrigin(request)) return NextResponse.json({ error: "Origin not allowed" }, { status: 403 });
  const access = await getAdminAccess();
  if (!access) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  let body: { notificationId?: unknown; action?: unknown };
  try { body = await request.json(); } catch { return NextResponse.json({ error: "Invalid request" }, { status: 400 }); }
  if (typeof body.notificationId !== "string" || !ObjectId.isValid(body.notificationId) || !["PUBLISH", "CANCEL"].includes(String(body.action))) {
    return NextResponse.json({ error: "Notification ID and valid action are required" }, { status: 400 });
  }

  try {
    const db = await getDatabase();
    const id = new ObjectId(body.notificationId);
    const notification = await db.collection("notifications").findOne({ _id: id });
    if (!notification) return NextResponse.json({ error: "Notification not found" }, { status: 404 });
    if (!access.isMainAdmin && (notification.createdBy !== String(access.session.adminId) || notification.targetType !== "DISTRICT" || !access.assignedDistricts.includes(String(notification.district)))) {
      return NextResponse.json({ error: "Notification is outside your assigned region" }, { status: 404 });
    }
    const action = body.action as "PUBLISH" | "CANCEL";
    if (action === "PUBLISH" && notification.status !== "DRAFT") return NextResponse.json({ error: "Only drafts can be published" }, { status: 409 });
    if (action === "CANCEL" && notification.status !== "PUBLISHED") return NextResponse.json({ error: "Only published notifications can be cancelled" }, { status: 409 });

    const status = action === "PUBLISH" ? "PUBLISHED" : "CANCELLED";
    await db.collection("notifications").updateOne({ _id: id, status: notification.status }, { $set: { status, publishedAt: action === "PUBLISH" ? new Date() : null, updatedAt: new Date(), reviewedBy: String(access.session.adminId) } });
    let queuedRecipients = 0;

    if (action === "PUBLISH") {
      const topicPreference = notification.category === "BLOOD_DONATION_CAMP" ? "campaignAlerts" : notification.category === "IMPORTANT_UPDATE" ? "emergencyAlerts" : "announcements";
      const jobs = [];
      for (const channel of notification.channels || ["IN_APP"]) {
        const channelPreference = channel === "IN_APP" ? "inApp" : channel === "EMAIL" ? "email" : "sms";
        const donorFilter: Record<string, unknown> = { status: "APPROVED", [`notificationPreferences.${channelPreference}`]: true, [`notificationPreferences.${topicPreference}`]: true };
        if (!access.isMainAdmin) donorFilter.state = access.assignedState;
        if (notification.targetType === "DISTRICT") donorFilter.district = notification.district;
        if (notification.targetType === "BLOOD_GROUP") donorFilter.bloodGroup = notification.bloodGroup;
        const donors = await db.collection("donors").find(donorFilter).project({ _id: 1 }).limit(10000).toArray();
        jobs.push(...donors.map((donor) => ({
          notificationId: String(id),
          donorId: String(donor._id),
          channel,
          idempotencyKey: `${id}:${donor._id}:${channel}`,
          status: channel === "IN_APP" ? "READY" : "QUEUED",
          createdAt: new Date(),
        })));
      }
      if (jobs.length) {
        const queue = db.collection("notificationJobs");
        await queue.createIndex({ idempotencyKey: 1 }, { unique: true });
        try { await queue.insertMany(jobs, { ordered: false }); } catch (error) {
          if (!(typeof error === "object" && error !== null && "code" in error && error.code === 11000)) throw error;
        }
      }
      queuedRecipients = new Set(jobs.map((job) => job.donorId)).size;
    }

    await db.collection("auditLogs").insertOne({ adminId: String(access.session.adminId), action: `NOTIFICATION_${action}`, entityType: "notification", entityId: body.notificationId, createdAt: new Date() });
    return NextResponse.json({ message: action === "PUBLISH" ? "Notification published" : "Notification cancelled", queuedRecipients });
  } catch { return NextResponse.json({ error: "Could not update notification" }, { status: 503 }); }
}
