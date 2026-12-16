import crypto from "node:crypto";
import { cookies } from "next/headers";
import { ObjectId } from "mongodb";
import { getDatabase } from "@/lib/mongodb";
import { hashToken } from "@/lib/adminAuth";

export const ORGANIZATION_SESSION_COOKIE = "blood_org_session";
const SESSION_DURATION_MS = 8 * 60 * 60 * 1000;

export async function createOrganizationSession(organizationId: string) {
  const token = crypto.randomBytes(32).toString("hex");
  const db = await getDatabase();
  await db.collection("organizationSessions").insertOne({
    tokenHash: hashToken(token),
    organizationId,
    createdAt: new Date(),
    expiresAt: new Date(Date.now() + SESSION_DURATION_MS),
  });
  return token;
}

export async function getOrganizationSession(expectedType?: "HOSPITAL" | "NGO") {
  const token = (await cookies()).get(ORGANIZATION_SESSION_COOKIE)?.value;
  if (!token || token.length > 128) return null;

  const db = await getDatabase();
  const session = await db.collection("organizationSessions").findOne({
    tokenHash: hashToken(token),
    expiresAt: { $gt: new Date() },
  });
  if (!session || typeof session.organizationId !== "string" || !ObjectId.isValid(session.organizationId)) return null;

  const organization = await db.collection("organizations").findOne({
    _id: new ObjectId(session.organizationId),
    status: "ACTIVE",
    verificationStatus: "APPROVED",
  });
  if (!organization || (expectedType && organization.organizationType !== expectedType)) return null;
  return { session, organization };
}

export function serializeOrganization(organization: Record<string, unknown>) {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { passwordHash: _passwordHash, ...safeOrganization } = organization;
  return { ...safeOrganization, _id: String(organization._id) };
}
