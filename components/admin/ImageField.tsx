"use client";

import { useEffect, useRef, useState } from "react";

interface MediaFile { name: string; url: string; size: number }

export async function uploadImage(file: File): Promise<string> {
  const body = new FormData();
  body.append("file", file);
  const res = await fetch("/api/admin/upload", { method: "POST", body });
  const json = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(json.error || "Upload failed.");
  return json.url as string;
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
          placeholder="/uploads/… or https://…"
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
  const [data, setData] = useState<{ uploads: MediaFile[]; builtin: MediaFile[] } | null>(null);

  useEffect(() => {
    fetch("/api/admin/media")
      .then((r) => r.json())
      .then(setData)
      .catch(() => setData({ uploads: [], builtin: [] }));
  }, []);

  const grid = (files: MediaFile[]) => (
    <div className="adm-grid">
      {files.map((f) => (
        <button type="button" key={f.url} className="adm-tile" onClick={() => onPick(f.url)} title={f.name}>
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
