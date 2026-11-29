import crypto from "node:crypto";

export const FOLDER = "kohinoor";
export const ALLOWED_FORMATS = "png,jpg,jpeg,webp,gif";

export interface CloudImage {
  id: string; // Cloudinary public_id, e.g. kohinoor/abc123
  name: string;
  url: string;
  size: number;
  modified: string;
}

function config() {
  const cloud = process.env.CLOUDINARY_CLOUD_NAME;
  const key = process.env.CLOUDINARY_API_KEY;
  const secret = process.env.CLOUDINARY_API_SECRET;
  if (!cloud || !key || !secret) {
    throw new Error(
      "Cloudinary is not configured. Set CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY and CLOUDINARY_API_SECRET."
    );
  }
  return { cloud, key, secret };
}

export function cloudinaryConfigured(): boolean {
  return Boolean(
    process.env.CLOUDINARY_CLOUD_NAME && process.env.CLOUDINARY_API_KEY && process.env.CLOUDINARY_API_SECRET
  );
}

// Cloudinary signature: sort params, join as k=v&k=v, append the API secret, SHA-1.
export function sign(params: Record<string, string | number>, secret: string): string {
  const toSign = Object.keys(params)
    .sort()
    .map((k) => `${k}=${params[k]}`)
    .join("&");
  return crypto.createHash("sha1").update(toSign + secret).digest("hex");
}

// Everything the browser needs to upload straight to Cloudinary (the file never
// passes through our server, so Vercel's request-size limit doesn't apply).
export function signUpload() {
  const { cloud, key, secret } = config();
  const timestamp = Math.floor(Date.now() / 1000);
  const params = { allowed_formats: ALLOWED_FORMATS, folder: FOLDER, timestamp };
  return {
    uploadUrl: `https://api.cloudinary.com/v1_1/${cloud}/image/upload`,
    apiKey: key,
    ...params,
    signature: sign(params, secret),
  };
}

function authHeader() {
  const { key, secret } = config();
  return "Basic " + Buffer.from(`${key}:${secret}`).toString("base64");
}

export async function listImages(): Promise<CloudImage[]> {
  const { cloud } = config();
  const qs = new URLSearchParams({ prefix: FOLDER + "/", max_results: "200" });
  const res = await fetch(`https://api.cloudinary.com/v1_1/${cloud}/resources/image/upload?${qs}`, {
    headers: { Authorization: authHeader() },
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`Cloudinary list failed (${res.status})`);
  const json = (await res.json()) as {
    resources: { public_id: string; secure_url: string; bytes: number; created_at: string }[];
  };
  return json.resources
    .map((r) => ({
      id: r.public_id,
      name: r.public_id.replace(FOLDER + "/", ""),
      url: r.secure_url,
      size: r.bytes,
      modified: r.created_at,
    }))
    .sort((a, b) => b.modified.localeCompare(a.modified));
}

export async function deleteImage(id: string): Promise<void> {
  const { cloud } = config();
  if (!id.startsWith(FOLDER + "/")) throw new Error("Not a managed image.");
  const qs = new URLSearchParams();
  qs.append("public_ids[]", id);
  const res = await fetch(`https://api.cloudinary.com/v1_1/${cloud}/resources/image/upload?${qs}`, {
    method: "DELETE",
    headers: { Authorization: authHeader() },
  });
  if (!res.ok) throw new Error(`Cloudinary delete failed (${res.status})`);
}
