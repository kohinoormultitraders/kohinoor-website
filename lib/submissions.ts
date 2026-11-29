import crypto from "node:crypto";
import { getDb } from "./db";
import type { Submission } from "./types";

interface SubmissionDoc {
  _id: string;
  createdAt: string;
  read: boolean;
  fields: { label: string; value: string }[];
}

async function collection() {
  return (await getDb()).collection<SubmissionDoc>("submissions");
}

const toSubmission = (d: SubmissionDoc): Submission => ({
  id: d._id,
  createdAt: d.createdAt,
  read: d.read,
  fields: d.fields,
});

export async function readSubmissions(): Promise<Submission[]> {
  const docs = await (await collection()).find({}).sort({ createdAt: -1 }).limit(500).toArray();
  return docs.map(toSubmission);
}

export async function countUnread(): Promise<number> {
  return (await collection()).countDocuments({ read: false });
}

export async function addSubmission(fields: { label: string; value: string }[]) {
  await (await collection()).insertOne({
    _id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
    read: false,
    fields,
  });
}

export async function setRead(id: string, read: boolean) {
  await (await collection()).updateOne({ _id: id }, { $set: { read } });
}

export async function removeSubmission(id: string) {
  await (await collection()).deleteOne({ _id: id });
}
