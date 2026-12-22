import { validateEnquiry } from "../../../lib/enquiry.js";
import { getDatabase } from "../../../lib/mongodb.js";

export async function POST(request) {
  const type = request.headers.get("content-type")?.split(";")[0].trim();
  if (type !== "application/json") {
    return Response.json({ error: "Expected JSON." }, { status: 415 });
  }
  if (Number(request.headers.get("content-length")) > 65536) {
    return Response.json({ error: "Enquiry too large." }, { status: 413 });
  }

  const input = await request.json().catch(() => null);
  const { enquiry, error } = validateEnquiry(input);
  if (error) return Response.json({ error }, { status: 400 });

  const startedAt = Date.now();
  try {
    const db = await getDatabase();
    const result = await db.collection("enquiries").insertOne({
      ...enquiry,
      createdAt: new Date(),
    });
    if (!result.acknowledged) {
      const error = new Error("Unacknowledged insert");
      error.code = "MONGODB_WRITE_UNACKNOWLEDGED";
      throw error;
    }
    return Response.json({ success: true }, { status: 201 });
  } catch (error) {
    // Driver messages can contain connection details. Log only diagnostic codes.
    console.error("Enquiry could not be saved", {
      environment: process.env.VERCEL_ENV || "local",
      region: process.env.VERCEL_REGION,
      elapsedMs: Date.now() - startedAt,
      topology: error.reason?.type,
      name: error.name,
      cause: error.cause?.name,
      code:
        error.code ??
        error.cause?.code ??
        error.cause?.cause?.code ??
        "UNKNOWN",
    });
    return Response.json(
      {
        error:
          "Couldn’t confirm delivery. Please try again or email me directly.",
      },
      { status: 503 },
    );
  }
}
