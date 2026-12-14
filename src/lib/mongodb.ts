import { MongoClient, Db } from "mongodb";

const uri = process.env.Mongo_URI;
let client: MongoClient | null = null;

export function getMongoClient(): MongoClient {
  if (!uri) throw new Error("Mongo_URI is not configured");
  if (!client) client = new MongoClient(uri);
  return client;
}

export async function getDatabase(): Promise<Db> {
  return getMongoClient().db("bloodbank");
}
