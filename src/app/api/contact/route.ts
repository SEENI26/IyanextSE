import { NextResponse } from "next/server";
import { contactSchema } from "@/lib/contact-schema";

/**
 * Contact enquiries.
 *
 * Phase 1: validates input server-side (same schema as the form) and drops
 * honeypot submissions. Enquiries are NOT stored yet; Phase 8 forwards them
 * to the FastAPI backend (MySQL + rate limiting + admin notification).
 *
 * Until then, production returns 503 so no visitor is told their enquiry was
 * received when it wasn't. In development it returns success so the UI flow
 * can be tested.
 */
export async function POST(request: Request) {
  let json: unknown;
  try {
    json = await request.json();
  } catch {
    return NextResponse.json({ message: "The request body must be valid JSON." }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(json);
  if (!parsed.success) {
    const errors: Record<string, string> = {};
    for (const issue of parsed.error.issues) errors[String(issue.path[0])] ??= issue.message;
    return NextResponse.json({ message: "Some fields need attention.", errors }, { status: 422 });
  }

  // Honeypot filled: pretend success, store nothing.
  if (parsed.data.website) return NextResponse.json({ ok: true }, { status: 202 });

  if (process.env.NODE_ENV === "production") {
    return NextResponse.json(
      { message: "Enquiries can't be received right now. Please try again later." },
      { status: 503 },
    );
  }

  return NextResponse.json({ ok: true, stored: false }, { status: 202 });
}
