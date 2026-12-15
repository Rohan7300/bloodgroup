import bcrypt from "bcryptjs";
import { ObjectId } from "mongodb";
import { NextResponse } from "next/server";
import { getAdminSession, isSameOrigin } from "@/lib/adminAuth";
import { getDatabase } from "@/lib/mongodb";

const districtNames = ["Almora", "Bageshwar", "Chamoli", "Champawat", "Dehradun", "Haridwar", "Nainital", "Pauri Garhwal", "Pithoragarh", "Rudraprayag", "Tehri Garhwal", "Udham Singh Nagar", "Uttarkashi"];

async function mainAdmin() {
  const session = await getAdminSession();
  if (!session || typeof session.adminId !== "string" || !ObjectId.isValid(session.adminId)) return null;
  const db = await getDatabase();
  const admin = await db.collection("admins").findOne({ _id: new ObjectId(session.adminId) });
  if (!admin || !["admin", "superadmin"].includes(String(admin.role || "").toLowerCase())) return null;
  return { session, db };
}

export async function GET() {
  try {
    const access = await mainAdmin();
    if (!access) return NextResponse.json({ error: "Main administrator access required" }, { status: 403 });
    const admins = await access.db.collection("admins").find({ role: { $in: ["state_admin", "district_admin"] } }).project({ passwordHash: 0 }).sort({ createdAt: -1 }).toArray();
    return NextResponse.json({ regions: admins.map((admin) => ({ ...admin, _id: String(admin._id) })) });
  } catch { return NextResponse.json({ error: "Could not load regional admins" }, { status: 503 }); }
}

export async function POST(request: Request) {
  if (!isSameOrigin(request)) return NextResponse.json({ error: "Origin not allowed" }, { status: 403 });
  let body: { username?: unknown; name?: unknown; password?: unknown; role?: unknown; assignedState?: unknown; assignedDistricts?: unknown };
  try { body = await request.json(); } catch { return NextResponse.json({ error: "Invalid request" }, { status: 400 }); }
  if (typeof body.username !== "string" || typeof body.name !== "string" || typeof body.password !== "string" || !["state_admin", "district_admin"].includes(String(body.role))) {
    return NextResponse.json({ error: "Name, username, password, and valid regional role are required" }, { status: 400 });
  }
  const username = body.username.trim().toLowerCase();
  if (username.length < 3 || username.length > 64 || body.name.trim().length < 2 || body.password.length < 12 || body.password.length > 200) {
    return NextResponse.json({ error: "Use a valid username, name, and password with at least 12 characters" }, { status: 400 });
  }
  const assignedState = typeof body.assignedState === "string" ? body.assignedState.trim() : "";
  const assignedDistricts = Array.isArray(body.assignedDistricts) ? body.assignedDistricts.filter((item): item is string => typeof item === "string" && districtNames.includes(item)) : [];
  if (assignedState !== "Uttarakhand" || (body.role === "district_admin" && assignedDistricts.length === 0)) {
    return NextResponse.json({ error: "Assign Uttarakhand and at least one valid district for district admins" }, { status: 400 });
  }

  try {
    const access = await mainAdmin();
    if (!access) return NextResponse.json({ error: "Main administrator access required" }, { status: 403 });
    const result = await access.db.collection("admins").insertOne({
      username,
      name: body.name.trim(),
      passwordHash: await bcrypt.hash(body.password, 12),
      role: body.role,
      assignedState,
      assignedDistricts: body.role === "district_admin" ? [...new Set(assignedDistricts)] : [],
      status: "ACTIVE",
      createdBy: String(access.session.adminId),
      createdAt: new Date(),
      updatedAt: new Date(),
    });
    await access.db.collection("auditLogs").insertOne({ adminId: String(access.session.adminId), action: "CREATE_REGIONAL_ADMIN", entityType: "admin", entityId: String(result.insertedId), createdAt: new Date() });
    return NextResponse.json({ message: "Regional administrator created", id: String(result.insertedId) }, { status: 201 });
  } catch (error) {
    if (typeof error === "object" && error !== null && "code" in error && error.code === 11000) return NextResponse.json({ error: "Username already exists" }, { status: 409 });
    return NextResponse.json({ error: "Could not create regional administrator" }, { status: 503 });
  }
}

export async function PATCH(request: Request) {
  if (!isSameOrigin(request)) return NextResponse.json({ error: "Origin not allowed" }, { status: 403 });
  let body: { adminId?: unknown; status?: unknown };
  try { body = await request.json(); } catch { return NextResponse.json({ error: "Invalid request" }, { status: 400 }); }
  if (typeof body.adminId !== "string" || !ObjectId.isValid(body.adminId) || !["ACTIVE", "SUSPENDED"].includes(String(body.status))) return NextResponse.json({ error: "Regional administrator ID and valid status are required" }, { status: 400 });
  try {
    const access = await mainAdmin();
    if (!access) return NextResponse.json({ error: "Main administrator access required" }, { status: 403 });
    const result = await access.db.collection("admins").updateOne({ _id: new ObjectId(body.adminId), role: { $in: ["state_admin", "district_admin"] } }, { $set: { status: body.status, updatedAt: new Date() } });
    if (!result.matchedCount) return NextResponse.json({ error: "Regional administrator not found" }, { status: 404 });
    await access.db.collection("auditLogs").insertOne({ adminId: String(access.session.adminId), action: `REGIONAL_ADMIN_${body.status}`, entityType: "admin", entityId: body.adminId, createdAt: new Date() });
    return NextResponse.json({ message: `Regional administrator ${String(body.status).toLowerCase()}` });
  } catch { return NextResponse.json({ error: "Could not update regional administrator" }, { status: 503 }); }
}