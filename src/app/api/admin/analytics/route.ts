import { NextResponse } from "next/server";
import { getAdminAccess, geographicFilter } from "@/lib/adminScope";
import { getDatabase } from "@/lib/mongodb";

export async function GET() {
  const access = await getAdminAccess();
  if (!access) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const db = await getDatabase();
    const donors = db.collection("donors");
    const requests = db.collection("bloodRequests");
    const organizations = db.collection("organizations");
    const campaigns = db.collection("campaigns");
    const notifications = db.collection("notifications");
    const jobs = db.collection("notificationJobs");
    const donorScope = geographicFilter(access, "state", "city");
    const requestScope = geographicFilter(access);
    const partnerScope = geographicFilter(access);
    const campaignScope = geographicFilter(access);
    const notificationScope = access.isMainAdmin ? {} : { createdBy: String(access.session.adminId) };
    const [donorTotal, verifiedDonors, donorStatuses, bloodGroups, districts, requestStatuses, organizationTypes, organizationStatuses, campaignStatuses, campaignRegistrations, notificationStatuses, deliveryStatuses] = await Promise.all([
      donors.countDocuments(donorScope),
      donors.countDocuments({ ...donorScope, verificationStatus: "ADMIN_VERIFIED" }),
      donors.aggregate([{ $match: donorScope }, { $group: { _id: "$status", count: { $sum: 1 } } }]).toArray(),
      donors.aggregate([{ $match: donorScope }, { $group: { _id: "$bloodGroup", count: { $sum: 1 } } }, { $sort: { _id: 1 } }]).toArray(),
      donors.aggregate([{ $match: donorScope }, { $group: { _id: "$district", count: { $sum: 1 } } }, { $sort: { count: -1 } }, { $limit: 20 }]).toArray(),
      requests.aggregate([{ $match: requestScope }, { $group: { _id: "$status", count: { $sum: 1 } } }]).toArray(),
      organizations.aggregate([{ $match: partnerScope }, { $group: { _id: "$organizationType", count: { $sum: 1 } } }]).toArray(),
      organizations.aggregate([{ $match: partnerScope }, { $group: { _id: "$status", count: { $sum: 1 } } }]).toArray(),
      campaigns.aggregate([{ $match: campaignScope }, { $group: { _id: "$status", count: { $sum: 1 } } }]).toArray(),
      db.collection("campaignRegistrations").countDocuments(access.isMainAdmin ? {} : { organizationId: { $in: (await campaigns.find(campaignScope).project({ organizationId: 1 }).toArray()).map((item) => item.organizationId) } }),
      notifications.aggregate([{ $match: notificationScope }, { $group: { _id: "$status", count: { $sum: 1 } } }]).toArray(),
      access.isMainAdmin ? jobs.aggregate([{ $group: { _id: { channel: "$channel", status: "$status" }, count: { $sum: 1 } } }]).toArray() : Promise.resolve([]),
    ]);
    return NextResponse.json({
      donors: { total: donorTotal, verified: verifiedDonors, statuses: donorStatuses, bloodGroups, districts },
      requests: { statuses: requestStatuses },
      organizations: { types: organizationTypes, statuses: organizationStatuses },
      campaigns: { statuses: campaignStatuses, registrations: campaignRegistrations },
      notifications: { statuses: notificationStatuses, deliveries: deliveryStatuses },
    });
  } catch { return NextResponse.json({ error: "Analytics unavailable" }, { status: 503 }); }
}
