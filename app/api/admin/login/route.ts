import { NextResponse } from "next/server";
import { COOKIE, adminConfigured, checkPassword, cookieOptions, makeToken } from "@/lib/auth";
import { clientIp, tooMany } from "@/lib/rateLimit";

export async function POST(req: Request) {
  if (!adminConfigured()) {
    return NextResponse.json(
      { error: "Admin is not configured. Set ADMIN_PASSWORD and ADMIN_SECRET in .env.local." },
      { status: 503 }
    );
  }
  if (tooMany("login:" + clientIp(req), 8, 15 * 60 * 1000)) {
    return NextResponse.json({ error: "Too many attempts. Try again in 15 minutes." }, { status: 429 });
  }
  const body = await req.json().catch(() => ({}));
  if (!checkPassword(String(body?.password ?? ""))) {
    return NextResponse.json({ error: "Wrong password." }, { status: 401 });
  }
  const res = NextResponse.json({ ok: true });
  res.cookies.set(COOKIE, makeToken(), cookieOptions);
  return res;
}
