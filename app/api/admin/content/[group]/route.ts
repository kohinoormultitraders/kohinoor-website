import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/auth";
import { getGroup, isGroupId, resetGroup, saveGroup } from "@/lib/content";

function dbError(e: unknown) {
  console.error("[cms] database error:", e);
  return NextResponse.json(
    { error: "Could not reach the database. Check MONGODB_URI and that your IP is allowed in MongoDB Atlas." },
    { status: 503 }
  );
}

type Ctx = { params: Promise<{ group: string }> };

async function guard(ctx: Ctx) {
  if (!(await isAdmin())) return { error: NextResponse.json({ error: "Not signed in." }, { status: 401 }) };
  const { group } = await ctx.params;
  if (!isGroupId(group)) return { error: NextResponse.json({ error: "Unknown group." }, { status: 404 }) };
  return { group };
}

export async function GET(_req: Request, ctx: Ctx) {
  const g = await guard(ctx);
  if (g.error) return g.error;
  return NextResponse.json(await getGroup(g.group!));
}

export async function PUT(req: Request, ctx: Ctx) {
  const g = await guard(ctx);
  if (g.error) return g.error;
  const body = await req.json().catch(() => null);
  if (!body || typeof body !== "object") {
    return NextResponse.json({ error: "Invalid data." }, { status: 400 });
  }
  try {
    await saveGroup(g.group!, body);
  } catch (e) {
    return dbError(e);
  }
  return NextResponse.json({ ok: true });
}

export async function DELETE(_req: Request, ctx: Ctx) {
  const g = await guard(ctx);
  if (g.error) return g.error;
  try {
    await resetGroup(g.group!);
  } catch (e) {
    return dbError(e);
  }
  return NextResponse.json({ ok: true });
}
