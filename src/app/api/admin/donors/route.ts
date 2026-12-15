import { cookies } from "next/headers";
import { ObjectId } from "mongodb";
import { NextResponse } from "next/server";
import { getDatabase } from "@/lib/mongodb";
import { notifyDonor } from "@/lib/notifications";

export async function GET() {
  const cookieStore = await cookies();
  const token = cookieStore.get("blood_admin_session")?.value;
  if (!token) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const db = await getDatabase();
    const session = await db.collection("adminSessions").findOne({ token, expiresAt: { $gt: new Date() } });
    if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const donors = await db.collection("donors").find({}).sort({ createdAt: -1 }).limit(250).toArray();
    const reviews = await db.collection("reviews").find({}).sort({ createdAt: -1 }).limit(100).toArray();
    return NextResponse.json({
      donors: donors.map((donor) => ({ ...donor, _id: String(donor._id), dateOfBirth: donor.dateOfBirth })),
      reviews: reviews.map((review) => ({ ...review, _id: String(review._id) })),
    });
  } catch { return NextResponse.json({ error: "Database unavailable" }, { status: 503 }); }
}

export async function PATCH(request: Request) {
  const cookieStore = await cookies();
  const token = cookieStore.get("blood_admin_session")?.value;
  if (!token) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  let body: { donorId?: string; status?: string };
  try { body = await request.json(); } catch { return NextResponse.json({ error: "Invalid request" }, { status: 400 }); }
  if (!body.donorId || !["PENDING", "APPROVED", "REJECTED"].includes(body.status || "")) {
    return NextResponse.json({ error: "Donor ID and valid status are required" }, { status: 400 });
  }
  const status = body.status as "PENDING" | "APPROVED" | "REJECTED";

  try {
    const db = await getDatabase();
    const session = await db.collection("adminSessions").findOne({ token, expiresAt: { $gt: new Date() } });
    if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    if (!ObjectId.isValid(body.donorId)) return NextResponse.json({ error: "Invalid donor ID" }, { status: 400 });

    const result = await db.collection("donors").updateOne(
      { _id: new ObjectId(body.donorId) },
      { $set: { status, updatedAt: new Date() } },
    );
    if (!result.matchedCount) return NextResponse.json({ error: "Donor not found" }, { status: 404 });
    if (status === "APPROVED") {
      const donor = await db.collection("donors").findOne({ _id: new ObjectId(body.donorId) });
      if (donor) {
        const notificationResults = await notifyDonor({ name: String(donor.fullName), mobileNumber: String(donor.mobileNumber), email: String(donor.email), type: "approved" });
        await db.collection("notificationLogs").insertOne({ donorId: body.donorId, type: "approved", results: notificationResults, createdAt: new Date() });
      }
    }
    return NextResponse.json({ message: `Donor ${status.toLowerCase()}` });
  } catch { return NextResponse.json({ error: "Database unavailable" }, { status: 503 }); }
}

export async function DELETE(request: Request) {
  const cookieStore = await cookies();
  const token = cookieStore.get("blood_admin_session")?.value;
  if (!token) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  let body: { donorId?: string };
  try { body = await request.json(); } catch { return NextResponse.json({ error: "Invalid request" }, { status: 400 }); }
  if (!body.donorId || !ObjectId.isValid(body.donorId)) {
    return NextResponse.json({ error: "Valid donor ID is required" }, { status: 400 });
  }

  try {
    const db = await getDatabase();
    const session = await db.collection("adminSessions").findOne({ token, expiresAt: { $gt: new Date() } });
    if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const result = await db.collection("donors").deleteOne({ _id: new ObjectId(body.donorId) });
    if (!result.deletedCount) return NextResponse.json({ error: "Donor not found" }, { status: 404 });

    await db.collection("auditLogs").insertOne({
      adminId: String(session.adminId),
      action: "REMOVE_DONOR",
      recordId: body.donorId,
      createdAt: new Date(),
    });
    return NextResponse.json({ message: "Donor removed from the organization and public directory" });
  } catch { return NextResponse.json({ error: "Database unavailable" }, { status: 503 }); }
}
