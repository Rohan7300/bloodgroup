import { NextResponse } from "next/server";
import { getDatabase } from "@/lib/mongodb";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get("category")?.slice(0, 40);
  const filter: Record<string, unknown> = {
    status: "PUBLISHED",
    visibility: "PUBLIC",
    $or: [{ expiresAt: { $exists: false } }, { expiresAt: "" }, { expiresAt: { $gte: new Date().toISOString().slice(0, 10) } }],
  };
  if (category) filter.category = category;
  try {
    const items = await (await getDatabase()).collection("notifications").find(filter)
      .project({ title: 1, category: 1, description: 1, createdAt: 1, publishedAt: 1, expiresAt: 1 })
      .sort({ publishedAt: -1 }).limit(100).toArray();
    return NextResponse.json({ notifications: items.map((item) => ({ ...item, _id: String(item._id) })) });
  } catch { return NextResponse.json({ notifications: [] }); }
}
