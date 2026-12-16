import { ObjectId } from "mongodb";
import { NextResponse } from "next/server";
import { getDatabase } from "@/lib/mongodb";
import { campaignInterestSchema } from "@/lib/validation";
import { isSameOrigin } from "@/lib/adminAuth";
import { getClientIp, hitRateLimit } from "@/lib/rateLimit";

export async function POST(request: Request) {
  if (!isSameOrigin(request)) return NextResponse.json({ error: "Origin not allowed" }, { status: 403 });
  let body: unknown;
  try { body = await request.json(); } catch { return NextResponse.json({ error: "Invalid request" }, { status: 400 }); }
  const parsed = campaignInterestSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "Please check your registration details", fields: parsed.error.flatten().fieldErrors }, { status: 400 });

  try {
    if (!(await hitRateLimit(`campaign-interest:${getClientIp(request)}`, 20, 60 * 60 * 1000))) {
      return NextResponse.json({ error: "Too many registrations from your network. Please try again later." }, { status: 429 });
    }
    const db = await getDatabase();
    const campaigns = db.collection("campaigns");
    const campaign = await campaigns.findOne({ _id: new ObjectId(parsed.data.campaignId), status: "PUBLISHED" });
    if (!campaign) return NextResponse.json({ error: "This campaign is no longer accepting interest" }, { status: 404 });
    const registrations = db.collection("campaignRegistrations");
    await registrations.createIndex({ campaignId: 1, email: 1 }, { unique: true });
    try {
      await registrations.insertOne({
        campaignId: parsed.data.campaignId,
        organizationId: String(campaign.organizationId),
        fullName: parsed.data.fullName,
        email: parsed.data.email.toLowerCase(),
        mobileNumber: parsed.data.mobileNumber,
        consent: true,
        status: "INTERESTED",
        createdAt: new Date(),
      });
    } catch (error) {
      if (typeof error === "object" && error !== null && "code" in error && error.code === 11000) return NextResponse.json({ error: "You have already registered interest in this campaign" }, { status: 409 });
      throw error;
    }
    return NextResponse.json({ message: "Your interest has been shared with the campaign organizer" }, { status: 201 });
  } catch (error) {
    console.error("Campaign registration failed", error);
    return NextResponse.json({ error: "Service unavailable. Please try again." }, { status: 503 });
  }
}
