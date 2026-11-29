import { defaultContent } from "./defaultContent";
import { dbConfigured, getDb } from "./db";
import type { Content, GroupId } from "./types";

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

// Earlier versions stored Products and Where to buy as exactly two fixed items
// ({ retail, bulk }). Carry those edits over into the new lists so nothing is lost.
function migrate(id: string, data: unknown): unknown {
  if (
    (id === "products" || id === "whereToBuy") &&
    isObject(data) &&
    !("items" in data) &&
    (isObject(data.retail) || isObject(data.bulk))
  ) {
    const { retail, bulk, ...rest } = data;
    let items = [retail, bulk].filter(isObject);
    if (id === "whereToBuy") {
      items = items.map((c) => ({ button: { label: "", href: "" }, ...c }));
    }
    return { ...rest, items };
  }
  return data;
}

interface ContentDoc {
  _id: string;
  data: unknown;
  updatedAt: Date;
}

async function collection() {
  return (await getDb()).collection<ContentDoc>("content");
}

// Reads every edited group in one query. If the database is unreachable the public
// site keeps working with the original design content instead of going down.
async function readSaved(): Promise<Json> {
  if (!dbConfigured()) return {};
  try {
    const docs = await (await collection()).find({}).toArray();
    const out: Json = {};
    for (const d of docs) out[d._id] = migrate(d._id, d.data);
    return out;
  } catch (e) {
    console.error("[cms] could not read content, showing defaults:", e);
    return {};
  }
}

export async function getContent(): Promise<Content> {
  return merge(defaultContent, await readSaved());
}

export async function getGroup<K extends GroupId>(id: K): Promise<Content[K]> {
  if (!dbConfigured()) return defaultContent[id];
  try {
    const doc = await (await collection()).findOne({ _id: id });
    return merge(defaultContent[id], migrate(id, doc?.data));
  } catch (e) {
    console.error("[cms] could not read content, showing defaults:", e);
    return defaultContent[id];
  }
}

export async function saveGroup(id: GroupId, value: unknown) {
  // Validate through merge so unknown keys are dropped and types stay sane.
  const data = merge(defaultContent[id], value);
  await (await collection()).updateOne(
    { _id: id },
    { $set: { data, updatedAt: new Date() } },
    { upsert: true }
  );
}

export async function resetGroup(id: GroupId) {
  await (await collection()).deleteOne({ _id: id });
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