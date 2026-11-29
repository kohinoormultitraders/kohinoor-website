"use client";

import { useEffect, useRef, useState } from "react";
import { optimizeUrl } from "@/lib/imageUrl";

interface MediaFile { name: string; url: string }

const MAX_BYTES = 8 * 1024 * 1024;

// Uploads straight from the browser to Cloudinary using a signature from our server,
// so the image never passes through Vercel (no 4.5 MB request limit).
export async function uploadImage(file: File): Promise<string> {
  if (file.size > MAX_BYTES) throw new Error("Image is larger than 8 MB.");
  const signRes = await fetch("/api/admin/upload/sign", { method: "POST" });
  const sig = await signRes.json().catch(() => ({}));
  if (!signRes.ok) throw new Error(sig.error || "Could not start the upload.");

  const body = new FormData();
  body.append("file", file);
  body.append("api_key", sig.apiKey);
  body.append("timestamp", String(sig.timestamp));
  body.append("folder", sig.folder);
  body.append("allowed_formats", sig.allowed_formats);
  body.append("signature", sig.signature);
  const res = await fetch(sig.uploadUrl, { method: "POST", body });
  const json = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(json?.error?.message || "Upload failed.");
  return optimizeUrl(json.secure_url as string);
}

export function ImageField({
  value,
  onChange,
}: {
  value: string;
  onChange: (v: string) => void;
}) {
  const fileRef = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [picker, setPicker] = useState(false);

  async function onFile(file?: File) {
    if (!file) return;
    setBusy(true);
    setError("");
    try {
      onChange(await uploadImage(file));
    } catch (e) {
      setError(e instanceof Error ? e.message : "Upload failed.");
    } finally {
      setBusy(false);
      if (fileRef.current) fileRef.current.value = "";
    }
  }

  return (
    <div className="adm-img">
      <div className="adm-img__preview">
        {value ? <img src={value} alt="" /> : <span>No image</span>}
      </div>
      <div className="adm-img__side">
        <input
          className="adm-input"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="https://… or /images/…"
        />
        <div className="adm-row">
          <input
            ref={fileRef}
            type="file"
            accept="image/png,image/jpeg,image/webp,image/gif"
            hidden
            onChange={(e) => onFile(e.target.files?.[0])}
          />
          <button type="button" className="adm-btn adm-btn--gold" disabled={busy} onClick={() => fileRef.current?.click()}>
            {busy ? "Uploading…" : "Upload new"}
          </button>
          <button type="button" className="adm-btn" onClick={() => setPicker(true)}>Choose existing</button>
          {value && <button type="button" className="adm-btn adm-btn--ghost" onClick={() => onChange("")}>Remove</button>}
        </div>
        {error && <p className="adm-alert">{error}</p>}
      </div>
      {picker && (
        <Picker
          onClose={() => setPicker(false)}
          onPick={(u) => {
            onChange(u);
            setPicker(false);
          }}
        />
      )}
    </div>
  );
}

function Picker({ onPick, onClose }: { onPick: (url: string) => void; onClose: () => void }) {
  const [data, setData] = useState<{ uploads: MediaFile[]; builtin: MediaFile[]; warning?: string } | null>(null);

  useEffect(() => {
    fetch("/api/admin/media")
      .then((r) => r.json())
      .then(setData)
      .catch(() => setData({ uploads: [], builtin: [] }));
  }, []);

  const grid = (files: MediaFile[]) => (
    <div className="adm-grid">
      {files.map((f) => (
        <button type="button" key={f.url} className="adm-tile" onClick={() => onPick(optimizeUrl(f.url))} title={f.name}>
          <img src={f.url} alt="" />
          <span>{f.name}</span>
        </button>
      ))}
    </div>
  );

  return (
    <div className="adm-modal" onClick={onClose}>
      <div className="adm-modal__box" onClick={(e) => e.stopPropagation()}>
        <div className="adm-modal__head">
          <h3>Choose an image</h3>
          <button type="button" className="adm-btn adm-btn--ghost" onClick={onClose}>Close</button>
        </div>
        {!data && <p className="adm-muted">Loading…</p>}
        {data && (
          <>
            {data.warning && <p className="adm-alert">{data.warning}</p>}
            <h4 className="adm-h4">Your uploads</h4>
            {data.uploads.length ? grid(data.uploads) : <p className="adm-muted">Nothing uploaded yet.</p>}
            <h4 className="adm-h4">From the original design</h4>
            {grid(data.builtin)}
          </>
        )}
      </div>
    </div>
  );
}
