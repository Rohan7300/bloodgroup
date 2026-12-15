// Usage: ADMIN_USERNAME=youradmin ADMIN_PASSWORD='a-long-unique-password' node --env-file=.env scripts/create-admin.mjs
// Creates the admin account, or resets its password, and signs out every active admin session.
import { MongoClient } from "mongodb";
import bcrypt from "bcryptjs";

const { Mongo_URI, ADMIN_USERNAME, ADMIN_PASSWORD } = process.env;
if (!Mongo_URI) throw new Error("Mongo_URI is not configured");
if (!ADMIN_USERNAME || !ADMIN_PASSWORD) throw new Error("Set ADMIN_USERNAME and ADMIN_PASSWORD");
if (ADMIN_PASSWORD.length < 14) throw new Error("ADMIN_PASSWORD must be at least 14 characters");

const client = new MongoClient(Mongo_URI);
try {
  await client.connect();
  const db = client.db("bloodbank");
  await db.collection("admins").updateOne(
    { username: ADMIN_USERNAME.trim().toLowerCase() },
    { $set: { passwordHash: await bcrypt.hash(ADMIN_PASSWORD, 12), role: "admin", updatedAt: new Date() }, $setOnInsert: { createdAt: new Date() } },
    { upsert: true },
  );
  await db.collection("adminSessions").deleteMany({});
  console.log(`Admin "${ADMIN_USERNAME.trim().toLowerCase()}" is ready. All existing admin sessions were removed.`);
} finally {
  await client.close();
}
