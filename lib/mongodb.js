import { MongoClient } from "mongodb";

export function getDatabase() {
  const uri = process.env.MONGODB_URI || process.env.MONOGO_URI;
  if (!uri) throw new Error("Missing MongoDB connection string");

  // Reuse the driver's connection pool across requests and development reloads.
  globalThis.portfolioMongoClient ??= new MongoClient(uri, {
    maxPoolSize: 5,
    serverSelectionTimeoutMS: 5000,
    socketTimeoutMS: 10000,
  });
  const hasDatabase = /^mongodb(?:\+srv)?:\/\/[^/]+\/[^?]+/.test(uri);
  return globalThis.portfolioMongoClient.db(
    process.env.MONGODB_DB || (hasDatabase ? undefined : "portfolio"),
  );
}
