import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { DATA_DIR } from "./content";
import type { Submission } from "./types";

const FILE = path.join(DATA_DIR, "submissions.json");

export function readSubmissions(): Submission[] {
  try {
    const parsed = JSON.parse(fs.readFileSync(FILE, "utf8"));
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function write(list: Submission[]) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  const tmp = FILE + ".tmp";
  fs.writeFileSync(tmp, JSON.stringify(list, null, 2));
  fs.renameSync(tmp, FILE);
}

export function addSubmission(fields: { label: string; value: string }[]) {
  const list = readSubmissions();
  list.unshift({
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
    read: false,
    fields,
  });
  write(list.slice(0, 2000));
}

export function setRead(id: string, read: boolean) {
  write(readSubmissions().map((s) => (s.id === id ? { ...s, read } : s)));
}

export function removeSubmission(id: string) {
  write(readSubmissions().filter((s) => s.id !== id));
}
