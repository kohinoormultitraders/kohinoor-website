"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { uploadImage } from "./ImageField";
import { optimizeUrl } from "@/lib/imageUrl";

interface MediaFile { id: string; name: string; url: string; size: number; modified: string }

export function MediaLibrary() {
  const [files, setFiles] = useState<MediaFile[] | null>(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const ref = useRef<HTMLInputElement>(null);

  const load = useCallback(async () => {
    const res = await fetch("/api/admin/media");
    const json = await res.json().catch(() => ({ uploads: [] }));
    setFiles(json.uploads || []);
    setError(json.warning || "");
  }, []);
  useEffect(() => { load(); }, [load]);

  async function onFiles(list: FileList | null) {
    if (!list?.length) return;
    setBusy(true);
    setError("");
    for (const f of Array.from(list)) {
      try { await uploadImage(f); } catch (e) { setError(`${f.name}: ${e instanceof Error ? e.message : "failed"}`); }
    }
    if (ref.current) ref.current.value = "";
    setBusy(false);
    load();
  }

  async function remove(f: MediaFile) {
    if (!confirm(`Delete ${f.name}? Any place still using it will show a broken image.`)) return;
    const res = await fetch(`/api/admin/media?id=${encodeURIComponent(f.id)}`, { method: "DELETE" });
    if (!res.ok) setError((await res.json().catch(() => ({}))).error || "Could not delete.");
    else load();
  }

  return (
    <>
      <div className="adm-row">
        <input ref={ref} type="file" hidden multiple accept="image/png,image/jpeg,image/webp,image/gif" onChange={(e) => onFiles(e.target.files)} />
        <button className="adm-btn adm-btn--gold" disabled={busy} onClick={() => ref.current?.click()}>{busy ? "Uploading…" : "Upload images"}</button>
      </div>
      {error && <p className="adm-alert">{error}</p>}
      {files && !files.length && <p className="adm-muted">No uploads yet.</p>}
      <div className="adm-grid adm-grid--lg">
        {files?.map((f) => (
          <div className="adm-tile adm-tile--static" key={f.id}>
            <img src={f.url} alt="" />
            <span title={f.name}>{f.name}</span>
            <small>{(f.size / 1024).toFixed(0)} KB</small>
            <div className="adm-row adm-row--tight">
              <button className="adm-btn adm-btn--sm" onClick={() => navigator.clipboard?.writeText(optimizeUrl(f.url))}>Copy link</button>
              <button className="adm-btn adm-btn--sm adm-btn--danger" onClick={() => remove(f)}>Delete</button>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
