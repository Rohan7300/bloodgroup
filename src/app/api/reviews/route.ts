import { NextResponse } from "next/server";
import { getDatabase } from "@/lib/mongodb";

export async function GET() {
  try {
    const db = await getDatabase();
    const reviews = await db.collection("reviews").find({}).sort({ createdAt: -1 }).limit(20).project({ _id: 0, name: 1, rating: 1, message: 1, createdAt: 1 }).toArray();
    return NextResponse.json(reviews);
  } catch { return NextResponse.json([]); }
}

export async function POST(request: Request) {
  let body: { name?: string; rating?: number; message?: string };
  try { body = await request.json(); } catch { return NextResponse.json({ error: "Invalid request" }, { status: 400 }); }
  const name = body.name?.trim();
  const message = body.message?.trim();
  const rating = Number(body.rating);
  if (!name || name.length < 2 || !message || message.length < 5 || !Number.isInteger(rating) || rating < 1 || rating > 5) {
    return NextResponse.json({ error: "Enter your name, a 1-5 rating, and a review of at least 5 characters" }, { status: 400 });
  }

  try {
    await (await getDatabase()).collection("reviews").insertOne({ name, rating, message, createdAt: new Date() });
    return NextResponse.json({ message: "Thank you for your review" }, { status: 201 });
  } catch { return NextResponse.json({ error: "Could not save your review" }, { status: 503 }); }
}
