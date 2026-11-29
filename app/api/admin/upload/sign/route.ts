import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/auth";
import { signUpload } from "@/lib/cloudinary";

// Returns a short-lived signature so the admin's browser can upload directly to Cloudinary.
export async function POST() {
  if (!(await isAdmin())) return NextResponse.json({ error: "Not signed in." }, { status: 401 });
  try {
    return NextResponse.json(signUpload());
  } catch (e) {
    return NextResponse.json({ error: e instanceof Error ? e.message : "Cloudinary error." }, { status: 503 });
  }
}
