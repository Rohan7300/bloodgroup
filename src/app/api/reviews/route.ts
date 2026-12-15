import { NextResponse } from "next/server";
import { getDatabase } from "@/lib/mongodb";
import { getClientIp, hitRateLimit } from "@/lib/rateLimit";

export async function GET() {
  try {
    const db = await getDatabase();
    const reviews = await db.collection("reviews").find({}).sort({ createdAt: -1 }).limit(20).project({ _id: 0, name: 1, rating: 1, message: 1, createdAt: 1 }).toArray();
    return NextResponse.json(reviews);
  } catch { return NextResponse.json([]); }
}

export async function POST(request: Request) {
  let body: { name?: unknown; rating?: unknown; message?: unknown };
  try { body = await request.json(); } catch { return NextResponse.json({ error: "Invalid request" }, { status: 400 }); }
  const name = typeof body.name === "string" ? body.name.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";
  const rating = Number(body.rating);
  if (name.length < 2 || name.length > 60 || message.length < 5 || message.length > 1000 || !Number.isInteger(rating) || rating < 1 || rating > 5) {
    return NextResponse.json({ error: "Enter your name (2-60 characters), a 1-5 rating, and a review of 5-1000 characters" }, { status: 400 });
  }

  try {
    if (!(await hitRateLimit(`review:${getClientIp(request)}`, 5, 60 * 60 * 1000))) {
      return NextResponse.json({ error: "Too many reviews from your network. Please try again later." }, { status: 429 });
    }
    await (await getDatabase()).collection("reviews").insertOne({ name, rating, message, createdAt: new Date() });
    return NextResponse.json({ message: "Thank you for your review" }, { status: 201 });
  } catch { return NextResponse.json({ error: "Could not save your review" }, { status: 503 }); }
}
