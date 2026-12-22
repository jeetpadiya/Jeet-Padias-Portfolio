import { MongoClient } from "mongodb";

export function getDatabase() {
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
  const hasDatabase = /^mongodb(?:\+srv)?:\/\/[^/]+\/[^?]+/.test(uri);
  return globalThis.portfolioMongoClient.db(
    process.env.MONGODB_DB || (hasDatabase ? undefined : "portfolio"),
  );
}
