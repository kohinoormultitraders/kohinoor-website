import fs from "node:fs";
import path from "node:path";
import { defaultContent } from "./defaultContent";
import type { Content, GroupId } from "./types";

export const DATA_DIR = path.join(process.cwd(), "data");
export const UPLOAD_DIR = path.join(DATA_DIR, "uploads");
const CONTENT_FILE = path.join(DATA_DIR, "content.json");

export const GROUP_IDS: GroupId[] = [
  "site",
  "home",
  "about",
  "products",
  "whereToBuy",
  "shared",
];

type Json = Record<string, unknown>;

function isObject(v: unknown): v is Json {
  return typeof v === "object" && v !== null && !Array.isArray(v);
}

// Saved values win; keys missing from the saved file fall back to the defaults.
// Arrays are replaced whole (so deleting a list item really deletes it).
function merge<T>(base: T, saved: unknown): T {
  if (isObject(base) && isObject(saved)) {
    const out: Json = { ...base };
    for (const key of Object.keys(base)) {
      if (key in saved) out[key] = merge((base as Json)[key], saved[key]);
    }
    return out as T;
  }
  if (Array.isArray(base)) return (Array.isArray(saved) ? saved : base) as T;
  if (typeof base === typeof saved) return saved as T;
  return base;
}

function readSaved(): Json {
  try {
    const raw = fs.readFileSync(CONTENT_FILE, "utf8");
    const parsed = JSON.parse(raw);
    return isObject(parsed) ? parsed : {};
  } catch {
    return {};
  }
}

export function getContent(): Content {
  return merge(defaultContent, readSaved());
}

export function getGroup<K extends GroupId>(id: K): Content[K] {
  return getContent()[id];
}

export function saveGroup(id: GroupId, value: unknown) {
  const saved = readSaved();
  // Validate through merge so unknown keys are dropped and types stay sane.
  saved[id] = merge(defaultContent[id], value);
  fs.mkdirSync(DATA_DIR, { recursive: true });
  const tmp = CONTENT_FILE + ".tmp";
  fs.writeFileSync(tmp, JSON.stringify(saved, null, 2));
  fs.renameSync(tmp, CONTENT_FILE);
}

export function resetGroup(id: GroupId) {
  const saved = readSaved();
  delete saved[id];
  fs.mkdirSync(DATA_DIR, { recursive: true });
  fs.writeFileSync(CONTENT_FILE, JSON.stringify(saved, null, 2));
}

export function isGroupId(v: string): v is GroupId {
  return (GROUP_IDS as string[]).includes(v);
}

// Accepts a plain map URL or a pasted <iframe ...> snippet and returns the src.
export function mapSrc(input: string): string {
  const m = input.match(/src=["']([^"']+)["']/i);
  const url = (m ? m[1] : input).trim().replace(/&amp;/g, "&");
  return /^https:\/\//i.test(url) ? url : "";
}
