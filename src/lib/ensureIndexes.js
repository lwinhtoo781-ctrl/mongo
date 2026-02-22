import { getClientPromise } from "@/lib/mongodb";

export async function ensureIndexes() {
  const client = await getClientPromise();
  const db = client.db("wad-01");

  await db.collection("user").createIndex({ username: 1 }, { unique: true });
  await db.collection("user").createIndex({ email: 1 }, { unique: true });
}