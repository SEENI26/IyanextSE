import { mkdir, writeFile } from "node:fs/promises";
import { randomUUID } from "node:crypto";
import { join } from "node:path";
import { NextResponse } from "next/server";
import { contactSchema } from "@/lib/contact-schema";

const MAX_BYTES = 32 * 1024;

export async function POST(request: Request) {
  if (!request.headers.get("content-type")?.toLowerCase().startsWith("application/json")) {
    return NextResponse.json({ message: "Please send JSON." }, { status: 415 });
  }
  const reader = request.body?.getReader();
  let json: unknown;
  try {
    const chunks: Uint8Array[] = [];
    let size = 0;
    while (reader) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.length;
      if (size > MAX_BYTES) {
        await reader.cancel();
        return NextResponse.json({ message: "Enquiry too long." }, { status: 413 });
      }
      chunks.push(value);
    }
    json = JSON.parse(Buffer.concat(chunks).toString());
  } catch {
    return NextResponse.json({ message: "The request body must be valid JSON." }, { status: 400 });
  }

  if (json && typeof json === "object" && "website" in json && json.website) {
    return NextResponse.json({ ok: true }, { status: 202 });
  }
  const parsed = contactSchema.safeParse(json);
  if (!parsed.success) {
    const errors: Record<string, string> = {};
    for (const issue of parsed.error.issues) errors[String(issue.path[0])] ??= issue.message;
    return NextResponse.json({ message: "Some fields need attention.", errors }, { status: 422 });
  }

  const inbox = process.env.ENQUIRY_DIR || join(process.cwd(), ".inbox");
  try {
    await mkdir(inbox, { recursive: true, mode: 0o700 });
    const record = { ...parsed.data, website: undefined, receivedAt: new Date().toISOString() };
    await writeFile(join(inbox, `${Date.now()}-${randomUUID()}.json`), JSON.stringify(record, null, 2), {
      flag: "wx", mode: 0o600,
    });
    return NextResponse.json({ ok: true }, { status: 201 });
  } catch {
    return NextResponse.json(
      { message: "Enquiries can't be received right now. Please try again later." },
      { status: 503 },
    );
  }
}
