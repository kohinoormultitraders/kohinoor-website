import { MongoClient, type Db } from "mongodb";

// One shared connection per server instance. Reused across requests and, in
// development, across hot reloads (otherwise every reload would open a new one).
const g = globalThis as unknown as { _mongo?: Promise<MongoClient> };

export function dbConfigured(): boolean {
  return Boolean(process.env.MONGODB_URI);
}

export async function getDb(): Promise<Db> {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error("MONGODB_URI is not set. Add it to .env.local (or your Vercel environment variables).");
  if (!g._mongo) {
    g._mongo = new MongoClient(uri, { maxPoolSize: 5 }).connect().catch((e) => {
      g._mongo = undefined; // let the next request retry
      throw e;
    });
  }
  return (await g._mongo).db(process.env.MONGODB_DB || "kohinoor");
}
