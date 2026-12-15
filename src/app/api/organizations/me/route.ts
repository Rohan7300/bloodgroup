import { NextResponse } from "next/server";
import { getOrganizationSession, serializeOrganization } from "@/lib/organizationAuth";

export async function GET() {
  try {
    const data = await getOrganizationSession();
    if (!data) return NextResponse.json({ error: "Organization session is invalid or inactive" }, { status: 401 });
    return NextResponse.json({ organization: serializeOrganization(data.organization as unknown as Record<string, unknown>) });
  } catch { return NextResponse.json({ error: "Service unavailable" }, { status: 503 }); }
}
