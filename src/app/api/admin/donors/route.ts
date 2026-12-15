import { ObjectId } from "mongodb";
import { NextResponse } from "next/server";
import { getDatabase } from "@/lib/mongodb";
import { notifyDonor } from "@/lib/notifications";
import { isSameOrigin } from "@/lib/adminAuth";
import { donorGeographicFilter, getAdminAccess, isWithinAdminScope } from "@/lib/adminScope";

export async function GET() {
  try {
    const access = await getAdminAccess();
    if (!access) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    const db = await getDatabase();

    const donors = await db.collection("donors").find(donorGeographicFilter(access)).sort({ createdAt: -1 }).limit(250).toArray();
    const reviews = await db.collection("reviews").find({}).sort({ createdAt: -1 }).limit(100).toArray();
    return NextResponse.json({
      donors: donors.map((donor) => ({ ...donor, _id: String(donor._id), dateOfBirth: donor.dateOfBirth })),
      reviews: access.isMainAdmin ? reviews.map((review) => ({ ...review, _id: String(review._id) })) : [],
      adminScope: { role: access.role, state: access.assignedState || null, districts: access.assignedDistricts, isMainAdmin: access.isMainAdmin },
    });
  } catch { return NextResponse.json({ error: "Database unavailable" }, { status: 503 }); }
}

export async function PATCH(request: Request) {
  if (!isSameOrigin(request)) return NextResponse.json({ error: "Origin not allowed" }, { status: 403 });

  let body: { donorId?: unknown; status?: unknown };
  try { body = await request.json(); } catch { return NextResponse.json({ error: "Invalid request" }, { status: 400 }); }
  if (typeof body.donorId !== "string" || typeof body.status !== "string" || !["PENDING", "APPROVED", "REJECTED"].includes(body.status)) {
    return NextResponse.json({ error: "Donor ID and valid status are required" }, { status: 400 });
  }
  const status = body.status as "PENDING" | "APPROVED" | "REJECTED";

  try {
    const access = await getAdminAccess();
    if (!access) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    const db = await getDatabase();
    if (!ObjectId.isValid(body.donorId)) return NextResponse.json({ error: "Invalid donor ID" }, { status: 400 });
    const donor = await db.collection("donors").findOne({ _id: new ObjectId(body.donorId) }, { projection: { state: 1, district: 1, city: 1 } });
    if (!donor || !isWithinAdminScope(access, donor.state, donor.district || donor.city)) return NextResponse.json({ error: "Donor not found in your assigned region" }, { status: 404 });

    const result = await db.collection("donors").updateOne(
      { _id: new ObjectId(body.donorId) },
      { $set: { status, updatedAt: new Date() } },
    );
    if (!result.matchedCount) return NextResponse.json({ error: "Donor not found" }, { status: 404 });
    if (status === "APPROVED") {
      const donorDetails = await db.collection("donors").findOne({ _id: new ObjectId(body.donorId) });
      if (donorDetails) {
        const notificationResults = await notifyDonor({ name: String(donorDetails.fullName), mobileNumber: String(donorDetails.mobileNumber), email: String(donorDetails.email), type: "approved" });
        await db.collection("notificationLogs").insertOne({ donorId: body.donorId, type: "approved", results: notificationResults, createdAt: new Date() });
      }
    }
    return NextResponse.json({ message: `Donor ${status.toLowerCase()}` });
  } catch { return NextResponse.json({ error: "Database unavailable" }, { status: 503 }); }
}

export async function DELETE(request: Request) {
  if (!isSameOrigin(request)) return NextResponse.json({ error: "Origin not allowed" }, { status: 403 });

  let body: { donorId?: unknown };
  try { body = await request.json(); } catch { return NextResponse.json({ error: "Invalid request" }, { status: 400 }); }
  if (typeof body.donorId !== "string" || !ObjectId.isValid(body.donorId)) {
    return NextResponse.json({ error: "Valid donor ID is required" }, { status: 400 });
  }

  try {
    const access = await getAdminAccess();
    if (!access) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    const db = await getDatabase();
    const donor = await db.collection("donors").findOne({ _id: new ObjectId(body.donorId) }, { projection: { state: 1, district: 1, city: 1 } });
    if (!donor || !isWithinAdminScope(access, donor.state, donor.district || donor.city)) return NextResponse.json({ error: "Donor not found in your assigned region" }, { status: 404 });

    const result = await db.collection("donors").deleteOne({ _id: new ObjectId(body.donorId) });
    if (!result.deletedCount) return NextResponse.json({ error: "Donor not found" }, { status: 404 });

    await db.collection("auditLogs").insertOne({
      adminId: String(access.session.adminId),
      action: "REMOVE_DONOR",
      recordId: body.donorId,
      createdAt: new Date(),
    });
    return NextResponse.json({ message: "Donor removed from the organization and public directory" });
  } catch { return NextResponse.json({ error: "Database unavailable" }, { status: 503 }); }
}
