import { defaultContent } from "./defaultContent";

export const MAX_UPLOAD = 8 * 1024 * 1024;

export interface BuiltinImage {
  name: string;
  url: string;
}

// Images that ship with the site (from the original design): found by scanning the
// default content for /images/… paths, so no file-system access is needed.
export function listBuiltin(): BuiltinImage[] {
  const found = new Set<string>();
  const walk = (v: unknown) => {
    if (typeof v === "string") {
      if (/^\/images\/[^\s]+\.(png|jpe?g|webp|gif)$/i.test(v)) found.add(v);
    } else if (Array.isArray(v)) v.forEach(walk);
    else if (v && typeof v === "object") Object.values(v).forEach(walk);
  };
  walk(defaultContent);
  return Array.from(found)
    .sort()
    .map((url) => ({ url, name: url.replace("/images/", "") }));
}
