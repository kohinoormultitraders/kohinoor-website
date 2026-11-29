// Adds Cloudinary's automatic format + quality (smaller files, faster pages).
// Safe to import from browser code (contains no secrets).
export function optimizeUrl(url: string): string {
  if (!/^https:\/\/res\.cloudinary\.com\//.test(url) || url.includes("/upload/f_auto")) return url;
  return url.replace("/upload/", "/upload/f_auto,q_auto/");
}
