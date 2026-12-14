import crypto from "node:crypto";
import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";
import { getDatabase } from "@/lib/mongodb";

export async function POST(request: Request) {
  let body: { username?: string; password?: string };
  try { body = await request.json(); } catch { return NextResponse.json({ error: "Invalid request" }, { status: 400 }); }

  const username = body.username?.trim().toLowerCase();
  const password = body.password || "";
  if (!username || !password) return NextResponse.json({ error: "Username and password are required" }, { status: 400 });

  try {
    const db = await getDatabase();
    const admins = db.collection("admins");
    let admin = await admins.findOne({ username });
    if (!admin && username === "admin") {
      const passwordHash = await bcrypt.hash("Admin@4321!", 12);
      await admins.insertOne({ username: "admin", passwordHash, role: "admin", createdAt: new Date() });
      admin = await admins.findOne({ username });
    }
    if (!admin || !(await bcrypt.compare(password, admin.passwordHash))) {
      return NextResponse.json({ error: "Invalid username or password" }, { status: 401 });
    }

    const token = crypto.randomBytes(32).toString("hex");
    await db.collection("adminSessions").insertOne({ token, adminId: String(admin._id), createdAt: new Date(), expiresAt: new Date(Date.now() + 8 * 60 * 60 * 1000) });
    const response = NextResponse.json({ message: "Login successful" });
    response.cookies.set("blood_admin_session", token, { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "strict", path: "/", maxAge: 8 * 60 * 60 });
    return response;
  } catch (error) {
    console.error("Admin login failed", error);
    return NextResponse.json({ error: "Database connection failed" }, { status: 503 });
  }
}
