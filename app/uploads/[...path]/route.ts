import fs from "node:fs";
import path from "node:path";
import { UPLOAD_DIR } from "@/lib/content";
import { MIME, safeName } from "@/lib/media";

// Serves images uploaded from the admin panel (stored in data/uploads).
export async function GET(_req: Request, ctx: { params: Promise<{ path: string[] }> }) {
  const { path: parts } = await ctx.params;
  const name = safeName(parts[parts.length - 1] || "");
  const type = MIME[path.extname(name).toLowerCase()];
  if (!name || !type) return new Response("Not found", { status: 404 });
  try {
    const data = fs.readFileSync(path.join(UPLOAD_DIR, name));
    return new Response(new Uint8Array(data), {
      headers: {
        "Content-Type": type,
        "Cache-Control": "public, max-age=31536000, immutable",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch {
    return new Response("Not found", { status: 404 });
  }
}
