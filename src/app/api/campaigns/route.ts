import { NextResponse } from "next/server";
import { getDatabase } from "@/lib/mongodb";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const district = searchParams.get("district")?.trim();
  const filter: Record<string, unknown> = { status: "PUBLISHED", endDate: { $gte: new Date().toISOString().slice(0, 10) } };
  if (district) filter.district = district;
  try {
    const campaigns = await (await getDatabase()).collection("campaigns").find(filter)
      .project({ campaignType: 1, title: 1, description: 1, location: 1, address: 1, startDate: 1, endDate: 1, targetDonorCount: 1, organizationName: 1, district: 1, state: 1, contactPerson: 1, contactNumber: 1 })
      .sort({ startDate: 1 }).limit(100).toArray();
    return NextResponse.json({ campaigns: campaigns.map((item) => ({ ...item, _id: String(item._id) })) });
  } catch { return NextResponse.json({ campaigns: [] }); }
}
