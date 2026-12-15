import { getDatabase } from "@/lib/mongodb";

interface RateLimitDoc {
  _id: string;
  count: number;
  expiresAt: Date;
}

let indexReady: Promise<unknown> | null = null;

export function getClientIp(request: Request): string {
  return request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || request.headers.get("x-real-ip") || "unknown";
}

/**
 * MongoDB-backed fixed-window limiter. Shared by every serverless instance.
 * Returns true when the request is allowed and false when the limit is exceeded.
 */
export async function hitRateLimit(key: string, limit: number, windowMs: number): Promise<boolean> {
  const db = await getDatabase();
  const collection = db.collection<RateLimitDoc>("rateLimits");
  indexReady ??= collection.createIndex({ expiresAt: 1 }, { expireAfterSeconds: 0 }).catch(() => undefined);
  await indexReady;

  const bucket = Math.floor(Date.now() / windowMs);
  const doc = await collection.findOneAndUpdate(
    { _id: `${key}:${bucket}` },
    { $inc: { count: 1 }, $setOnInsert: { expiresAt: new Date((bucket + 2) * windowMs) } },
    { upsert: true, returnDocument: "after" },
  );
  return (doc?.count ?? 1) <= limit;
}
