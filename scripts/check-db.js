import { getDatabase } from "../lib/mongodb.js";

try {
  const db = await getDatabase();
  await db.command({ ping: 1 });
  console.log("MongoDB ping succeeded.");
} catch (error) {
  console.error("MongoDB connection failed.", error.name, error.code ?? "");
  process.exitCode = 1;
} finally {
  await globalThis.portfolioMongoClient?.close();
}
