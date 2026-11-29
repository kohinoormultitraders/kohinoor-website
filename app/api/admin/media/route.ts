import fs from "node:fs";
import path from "node:path";
import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/auth";
import { UPLOAD_DIR } from "@/lib/content";
import { listBuiltin, listMedia, safeName } from "@/lib/media";

export async function GET() {
  if (!(await isAdmin())) return NextResponse.json({ error: "Not signed in." }, { status: 401 });
  return NextResponse.json({ uploads: listMedia(), builtin: listBuiltin() });
}

export async function DELETE(req: Request) {
  if (!(await isAdmin())) return NextResponse.json({ error: "Not signed in." }, { status: 401 });
  const name = safeName(new URL(req.url).searchParams.get("name") || "");
  if (!name) return NextResponse.json({ error: "Missing name." }, { status: 400 });
  try {
    fs.unlinkSync(path.join(UPLOAD_DIR, name));
  } catch {
    return NextResponse.json({ error: "File not found." }, { status: 404 });
  }
  return NextResponse.json({ ok: true });
}
