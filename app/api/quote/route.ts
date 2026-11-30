import { NextResponse } from "next/server";
import { clientIp, tooMany } from "@/lib/rateLimit";
import { addSubmission } from "@/lib/submissions";
import { getGroup } from "@/lib/content";
import { sendQuoteEmail } from "@/lib/mail";

export async function POST(req: Request) {
  if (tooMany("quote:" + clientIp(req), 5, 10 * 60 * 1000)) {
    return NextResponse.json({ error: "Too many messages. Please try again later." }, { status: 429 });
  }
  const body = await req.json().catch(() => null);
  // Honeypot: bots fill the hidden field. Pretend success, store nothing.
  if (body?.website) return NextResponse.json({ ok: true });

  const raw = Array.isArray(body?.fields) ? body.fields.slice(0, 20) : [];
  const defs = (await getGroup("shared")).quote.fields;
  const fields = raw
    .map((f: { label?: unknown; value?: unknown }) => ({
      label: String(f?.label ?? "").slice(0, 100),
      value: String(f?.value ?? "").trim().slice(0, 3000),
    }))
    .filter((f: { label: string }) => f.label);

  for (const def of defs) {
    const sent = fields.find((f: { label: string }) => f.label === def.label);
    if (def.required && !sent?.value) {
      return NextResponse.json({ error: `Please fill in “${def.label}”.` }, { status: 400 });
    }
  }
  if (!fields.some((f: { value: string }) => f.value)) {
    return NextResponse.json({ error: "Please fill in the form." }, { status: 400 });
  }
  try {
    await addSubmission(fields);
  } catch (e) {
    console.error("[cms] could not store quote request:", e);
    return NextResponse.json({ error: "Sorry, we could not send your message. Please call or email us." }, { status: 503 });
  }
    // Email the owner. Best effort: it never fails the form (the request is already saved).
  // Awaited on purpose: serverless hosts can stop the function right after the response.
  await sendQuoteEmail({
    fields,
    defs,
    fallbackTo: (await getGroup("site")).contact.email,
    adminUrl: new URL("/admin/enquiries", req.url).toString(),
  });
  return NextResponse.json({ ok: true });
}
