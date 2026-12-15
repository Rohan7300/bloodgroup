import { NextResponse } from "next/server";
import { getDatabase } from "@/lib/mongodb";
import { bloodGroups } from "@/lib/validation";

const escapeRegex = (value: string) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const bloodGroup = searchParams.get("bloodGroup")?.trim().slice(0, 5);
  const city = searchParams.get("city")?.trim().slice(0, 60);
  const name = searchParams.get("name")?.trim().slice(0, 50);

  try {
    const db = await getDatabase();
    const filter: Record<string, unknown> = { state: "Uttarakhand", status: "APPROVED" };
    if (bloodGroup && (bloodGroups as readonly string[]).includes(bloodGroup)) filter.bloodGroup = bloodGroup;
    if (city) filter.city = city;
    if (name) filter.fullName = { $regex: escapeRegex(name), $options: "i" };

    const donors = await db.collection("donors").find(filter).project({ _id: 1, fullName: 1, bloodGroup: 1, state: 1, city: 1, verificationLevel: 1, verificationStatus: 1 }).limit(100).toArray();
    return NextResponse.json(donors.map((donor) => ({
      id: String(donor._id),
      fullName: donor.fullName,
      bloodGroup: donor.bloodGroup,
      state: "Uttarakhand",
      city: donor.city,
      verificationLevel: donor.verificationLevel === "ADMIN_VERIFIED" && donor.verificationStatus === "ADMIN_VERIFIED" ? "ADMIN_VERIFIED" : "REGISTERED",
      verificationDisclaimer: "Verification is not medical eligibility or a guarantee of availability.",
    })));
  } catch (error) {
    console.error("Public donors failed", error);
    return NextResponse.json([]);
  }
}
