import { ObjectId } from "mongodb";
import { getDatabase } from "@/lib/mongodb";
import { getAdminSession } from "@/lib/adminAuth";

export interface AdminAccess {
  session: { adminId: string; [key: string]: unknown };
  admin: Record<string, unknown>;
  role: string;
  isMainAdmin: boolean;
  assignedState?: string;
  assignedDistricts: string[];
}

export async function getAdminAccess(): Promise<AdminAccess | null> {
  const session = await getAdminSession();
  if (!session || typeof session.adminId !== "string" || !ObjectId.isValid(session.adminId)) return null;
  const admin = await (await getDatabase()).collection("admins").findOne({ _id: new ObjectId(session.adminId) });
  if (!admin || admin.status === "SUSPENDED") return null;
  const role = String(admin.role || "admin").toLowerCase();
  const isMainAdmin = ["admin", "superadmin"].includes(role);
  const assignedState = typeof admin.assignedState === "string" ? admin.assignedState : undefined;
  const assignedDistricts = Array.isArray(admin.assignedDistricts) ? admin.assignedDistricts.filter((item): item is string => typeof item === "string") : [];
  if (!isMainAdmin && (!assignedState || !["state_admin", "district_admin"].includes(role) || (role === "district_admin" && assignedDistricts.length === 0))) return null;
  return { session: session as unknown as { adminId: string; [key: string]: unknown }, admin: admin as Record<string, unknown>, role, isMainAdmin, assignedState, assignedDistricts };
}

export function geographicFilter(access: AdminAccess, stateField = "state", districtField = "district"): Record<string, unknown> {
  if (access.isMainAdmin) return {};
  if (access.role === "state_admin") return { [stateField]: access.assignedState };
  return { [stateField]: access.assignedState, [districtField]: { $in: access.assignedDistricts } };
}

const districtCities: Record<string, string[]> = {
  "Almora": ["Almora"],
  "Bageshwar": ["Bageshwar"],
  "Chamoli": ["Chamoli"],
  "Champawat": ["Champawat"],
  "Udham Singh Nagar": ["Udham Singh Nagar"],
  "Uttarkashi": ["Uttarkashi"],
  "Pithoragarh": ["Pithoragarh"],
  "Pauri Garhwal": ["Pauri"],
  "Tehri Garhwal": ["Tehri"],
  "Nainital": ["Nainital", "Haldwani"],
  "Haridwar": ["Haridwar", "Roorkee"],
  "Dehradun": ["Dehradun", "Rishikesh"],
};

const cityDistrict: Record<string, string> = Object.fromEntries(Object.entries(districtCities).flatMap(([district, cities]) => cities.map((city) => [city, district])));

export function districtForCity(city: unknown): string {
  return typeof city === "string" ? cityDistrict[city] || city : "";
}

export function donorGeographicFilter(access: AdminAccess): Record<string, unknown> {
  if (access.isMainAdmin) return {};
  if (access.role === "state_admin") return { state: access.assignedState };
  const cities = access.assignedDistricts.flatMap((district) => districtCities[district] || [district]);
  return { state: access.assignedState, $or: [{ district: { $in: access.assignedDistricts } }, { city: { $in: cities } }] };
}

export function isWithinAdminScope(access: AdminAccess, state: unknown, district: unknown): boolean {
  if (access.isMainAdmin) return true;
  if (state !== access.assignedState) return false;
  const districtValue = String(district || "");
  return access.role === "state_admin" || access.assignedDistricts.includes(districtValue) || access.assignedDistricts.includes(districtForCity(districtValue));
}
