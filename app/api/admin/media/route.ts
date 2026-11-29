import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/auth";
import { listImages, deleteImage } from "@/lib/cloudinary";
import { listBuiltin } from "@/lib/media";

export async function GET() {
  if (!(await isAdmin())) return NextResponse.json({ error: "Not signed in." }, { status: 401 });
  try {
    return NextResponse.json({ uploads: await listImages(), builtin: listBuiltin() });
  } catch (e) {
    // Still let the picker show the original design images if Cloudinary is unreachable.
    return NextResponse.json({
      uploads: [],
      builtin: listBuiltin(),
      warning: e instanceof Error ? e.message : "Could not load uploads.",
    });
  }
}

export async function DELETE(req: Request) {
  if (!(await isAdmin())) return NextResponse.json({ error: "Not signed in." }, { status: 401 });
  const id = new URL(req.url).searchParams.get("id") || "";
  if (!id) return NextResponse.json({ error: "Missing id." }, { status: 400 });
  try {
    await deleteImage(id);
  } catch (e) {
    return NextResponse.json({ error: e instanceof Error ? e.message : "Delete failed." }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
