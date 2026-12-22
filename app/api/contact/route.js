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

  try {
    const result = await getDatabase()
      .collection("enquiries")
      .insertOne({
        ...enquiry,
        createdAt: new Date(),
      });
    if (!result.acknowledged) throw new Error("Unacknowledged insert");
    return Response.json({ success: true }, { status: 201 });
  } catch (error) {
    console.error("Enquiry could not be saved", error.name, error.code);
    return Response.json(
      {
        error:
          "Couldn’t confirm delivery. Please try again or email me directly.",
      },
      { status: 503 },
    );
  }
}
