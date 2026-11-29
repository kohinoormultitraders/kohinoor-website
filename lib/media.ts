import fs from "node:fs";
import path from "node:path";
import { UPLOAD_DIR } from "./content";

export const MAX_UPLOAD = 8 * 1024 * 1024;

export const MIME: Record<string, string> = {
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".gif": "image/gif",
};

// Detect the real type from the file's first bytes (never trust the filename).
export function sniff(buf: Buffer): string | null {
  if (buf.length < 12) return null;
  if (buf.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) return ".png";
  if (buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) return ".jpg";
  if (buf.subarray(0, 4).toString("latin1") === "RIFF" && buf.subarray(8, 12).toString("latin1") === "WEBP") return ".webp";
  if (buf.subarray(0, 3).toString("latin1") === "GIF") return ".gif";
  return null;
}

export function safeName(name: string): string {
  return path.basename(name).replace(/[^a-zA-Z0-9._-]/g, "");
}

export interface MediaFile {
  name: string;
  url: string;
  size: number;
  modified: string;
}

function listDir(dir: string, urlPrefix: string): MediaFile[] {
  try {
    return fs
      .readdirSync(dir)
      .filter((n) => path.extname(n).toLowerCase() in MIME)
      .map((name) => {
        const st = fs.statSync(path.join(dir, name));
        return { name, url: `${urlPrefix}/${name}`, size: st.size, modified: st.mtime.toISOString() };
      })
      .sort((a, b) => b.modified.localeCompare(a.modified));
  } catch {
    return [];
  }
}

// Images uploaded from the admin panel.
export function listMedia(): MediaFile[] {
  return listDir(UPLOAD_DIR, "/uploads");
}

// Images that ship with the site (from the original design).
export function listBuiltin(): MediaFile[] {
  return listDir(path.join(process.cwd(), "public", "images"), "/images").sort((a, b) =>
    a.name.localeCompare(b.name)
  );
}
