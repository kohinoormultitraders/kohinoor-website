import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/auth";
import { readSubmissions, removeSubmission, setRead } from "@/lib/submissions";

export async function GET() {
  if (!(await isAdmin())) return NextResponse.json({ error: "Not signed in." }, { status: 401 });
  return NextResponse.json(await readSubmissions());
}

export async function PATCH(req: Request) {
  if (!(await isAdmin())) return NextResponse.json({ error: "Not signed in." }, { status: 401 });
  const body = await req.json().catch(() => ({}));
  if (typeof body?.id !== "string") return NextResponse.json({ error: "Missing id." }, { status: 400 });
  await setRead(body.id, Boolean(body.read));
  return NextResponse.json({ ok: true });
}

export async function DELETE(req: Request) {
  if (!(await isAdmin())) return NextResponse.json({ error: "Not signed in." }, { status: 401 });
  const id = new URL(req.url).searchParams.get("id");
  if (!id) return NextResponse.json({ error: "Missing id." }, { status: 400 });
  await removeSubmission(id);
  return NextResponse.json({ ok: true });
}
