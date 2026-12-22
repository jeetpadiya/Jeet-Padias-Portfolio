import { MongoClient } from "mongodb";

export async function getDatabase() {
  const uri = process.env.MONGODB_URI?.trim() || process.env.MONOGO_URI?.trim();
  if (!uri) {
    const error = new Error("Missing MongoDB connection string");
    error.code = "MONGODB_URI_MISSING";
    throw error;
  }

  // Reuse the driver's connection pool across requests and development reloads.
  globalThis.portfolioMongoClient ??= new MongoClient(uri, {
    maxPoolSize: 5,
    // Give a cold function time to discover the replica set and retry a slow handshake.
    connectTimeoutMS: 7500,
    serverSelectionTimeoutMS: 15000,
    socketTimeoutMS: 10000,
  });
  // After a failed first connection the driver can retain a closed topology.
  // connect() reuses a healthy pool and reopens a closed one before any write.
  const client = globalThis.portfolioMongoClient;
  await client.connect();
  const hasDatabase = /^mongodb(?:\+srv)?:\/\/[^/]+\/[^?]+/.test(uri);
  return client.db(
    process.env.MONGODB_DB || (hasDatabase ? undefined : "portfolio"),
  );
}
