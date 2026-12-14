import { NextResponse } from "next/server";
import { getDatabase } from "@/lib/mongodb";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const bloodGroup = searchParams.get("bloodGroup")?.trim();
  const city = searchParams.get("city")?.trim();
  const name = searchParams.get("name")?.trim();

  try {
    const db = await getDatabase();
    const filter: Record<string, unknown> = { state: "Uttarakhand", status: "APPROVED" };
    if (bloodGroup) filter.bloodGroup = bloodGroup;
    if (city) filter.city = city;
    if (name) filter.fullName = { $regex: name, $options: "i" };

    const donors = await db.collection("donors").find(filter).project({ _id: 1, fullName: 1, bloodGroup: 1, state: 1, city: 1 }).limit(100).toArray();
    return NextResponse.json(donors.map((donor) => ({ id: String(donor._id), fullName: donor.fullName, bloodGroup: donor.bloodGroup, state: "Uttarakhand", city: donor.city })));
  } catch (error) {
    console.error("Public donors failed", error);
    return NextResponse.json([]);
  }
}
