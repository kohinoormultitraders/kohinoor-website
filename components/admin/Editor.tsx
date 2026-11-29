"use client";

import { useEffect, useMemo, useState } from "react";
import type { Field } from "@/lib/schema";
import { ImageField } from "./ImageField";

type Json = any; // eslint-disable-line @typescript-eslint/no-explicit-any

function blank(fields: Field[]): Json {
  const o: Json = {};
  for (const f of fields) {
    switch (f.type) {
      case "boolean": o[f.key] = false; break;
      case "select": o[f.key] = f.options[0]?.value ?? ""; break;
      case "strings":
      case "list": o[f.key] = []; break;
      case "group": o[f.key] = blank(f.fields); break;
      default: o[f.key] = "";
    }
  }
  return o;
}

function move<T>(arr: T[], from: number, to: number): T[] {
  if (to < 0 || to >= arr.length) return arr;
  const next = arr.slice();
  const [it] = next.splice(from, 1);
  next.splice(to, 0, it);
  return next;
}

function Label({ f }: { f: Field }) {
  return (
    <>
      <span className="adm-label">{f.label}</span>
      {"help" in f && f.help ? <span className="adm-help">{f.help}</span> : null}
    </>
  );
}

function FieldView({ f, value, onChange }: { f: Field; value: Json; onChange: (v: Json) => void }) {
  switch (f.type) {
    case "text":
    case "url":
      return (
        <label className="adm-field">
          <Label f={f} />
          <input className="adm-input" value={value ?? ""} onChange={(e) => onChange(e.target.value)} />
        </label>
      );
    case "textarea":
      return (
        <label className="adm-field">
          <Label f={f} />
          <textarea className="adm-input" rows={f.rows ?? 4} value={value ?? ""} onChange={(e) => onChange(e.target.value)} />
        </label>
      );
    case "boolean":
      return (
        <label className="adm-check">
          <input type="checkbox" checked={Boolean(value)} onChange={(e) => onChange(e.target.checked)} />
          <span>{f.label}</span>
        </label>
      );
    case "select":
      return (
        <label className="adm-field">
          <Label f={f} />
          <select className="adm-input" value={value ?? ""} onChange={(e) => onChange(e.target.value)}>
            {f.options.map((o) => (
              <option key={o.value} value={o.value}>{o.label}</option>
            ))}
          </select>
        </label>
      );
    case "image":
      return (
        <div className="adm-field">
          <Label f={f} />
          <ImageField value={value ?? ""} onChange={onChange} />
        </div>
      );
    case "strings": {
      const list: string[] = Array.isArray(value) ? value : [];
      return (
        <div className="adm-field">
          <Label f={f} />
          {list.map((s, i) => (
            <div className="adm-row adm-row--tight" key={i}>
              <input className="adm-input" value={s} onChange={(e) => onChange(list.map((x, j) => (j === i ? e.target.value : x)))} />
              <button type="button" className="adm-icon" title="Move up" onClick={() => onChange(move(list, i, i - 1))}>↑</button>
              <button type="button" className="adm-icon" title="Move down" onClick={() => onChange(move(list, i, i + 1))}>↓</button>
              <button type="button" className="adm-icon adm-icon--danger" title="Remove" onClick={() => onChange(list.filter((_, j) => j !== i))}>✕</button>
            </div>
          ))}
          <button type="button" className="adm-btn adm-btn--sm" onClick={() => onChange([...list, ""])}>+ {f.addLabel || "Add"}</button>
        </div>
      );
    }
    case "group":
      return (
        <fieldset className="adm-group">
          <legend>{f.label}</legend>
          <Fields fields={f.fields} value={value ?? {}} onChange={onChange} />
        </fieldset>
      );
    case "list": {
      const list: Json[] = Array.isArray(value) ? value : [];
      return (
        <div className="adm-field">
          <Label f={f} />
          {list.map((item, i) => (
            <div className="adm-item" key={i}>
              <div className="adm-item__head">
                <b>{f.itemLabel} {i + 1}</b>
                <span className="adm-row adm-row--tight">
                  <button type="button" className="adm-icon" title="Move up" onClick={() => onChange(move(list, i, i - 1))}>↑</button>
                  <button type="button" className="adm-icon" title="Move down" onClick={() => onChange(move(list, i, i + 1))}>↓</button>
                  <button
                    type="button"
                    className="adm-icon adm-icon--danger"
                    title="Remove"
                    onClick={() => confirm(`Remove this ${f.itemLabel.toLowerCase()}?`) && onChange(list.filter((_, j) => j !== i))}
                  >✕</button>
                </span>
              </div>
              <Fields fields={f.fields} value={item} onChange={(v) => onChange(list.map((x, j) => (j === i ? v : x)))} />
            </div>
          ))}
          <button type="button" className="adm-btn adm-btn--sm" onClick={() => onChange([...list, blank(f.fields)])}>+ Add {f.itemLabel.toLowerCase()}</button>
        </div>
      );
    }
  }
}

function Fields({ fields, value, onChange }: { fields: Field[]; value: Json; onChange: (v: Json) => void }) {
  return (
    <>
      {fields.map((f) => (
        <FieldView key={f.key} f={f} value={value?.[f.key]} onChange={(v) => onChange({ ...value, [f.key]: v })} />
      ))}
    </>
  );
}

export function Editor({
  groupId,
  title,
  description,
  fields,
  initial,
  viewUrl,
}: {
  groupId: string;
  title: string;
  description: string;
  fields: Field[];
  initial: Json;
  viewUrl: string;
}) {
  const [data, setData] = useState<Json>(initial);
  const [saved, setSaved] = useState<string>(() => JSON.stringify(initial));
  const [status, setStatus] = useState<{ kind: "ok" | "err"; text: string } | null>(null);
  const [busy, setBusy] = useState(false);
  const dirty = useMemo(() => JSON.stringify(data) !== saved, [data, saved]);

  useEffect(() => {
    if (!dirty) return;
    const h = (e: BeforeUnloadEvent) => { e.preventDefault(); e.returnValue = ""; };
    window.addEventListener("beforeunload", h);
    return () => window.removeEventListener("beforeunload", h);
  }, [dirty]);

  async function save() {
    setBusy(true);
    setStatus(null);
    const res = await fetch(`/api/admin/content/${groupId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    }).catch(() => null);
    setBusy(false);
    if (res?.ok) {
      setSaved(JSON.stringify(data));
      setStatus({ kind: "ok", text: "Saved. The website is updated." });
    } else if (res?.status === 401) {
      setStatus({ kind: "err", text: "Your session expired. Please sign in again." });
    } else {
      setStatus({ kind: "err", text: "Could not save. Please try again." });
    }
  }

  async function reset() {
    if (!confirm("Discard all your changes in this section and go back to the original design text and images?")) return;
    setBusy(true);
    const res = await fetch(`/api/admin/content/${groupId}`, { method: "DELETE" }).catch(() => null);
    if (res?.ok) window.location.reload();
    else { setBusy(false); setStatus({ kind: "err", text: "Could not reset." }); }
  }

  return (
    <div className="adm-page">
      <div className="adm-sticky">
        <div>
          <h1 className="adm-h1">{title}</h1>
          <p className="adm-lead">{description}</p>
        </div>
        <div className="adm-row">
          <a className="adm-btn" href={viewUrl} target="_blank" rel="noreferrer">View page ↗</a>
          <button className="adm-btn adm-btn--gold" onClick={save} disabled={busy || !dirty}>
            {busy ? "Saving…" : dirty ? "Save changes" : "Saved"}
          </button>
        </div>
      </div>
      {status && <p className={"adm-alert " + (status.kind === "ok" ? "adm-alert--ok" : "")}>{status.text}</p>}
      <div className="adm-form">
        <Fields fields={fields} value={data} onChange={setData} />
      </div>
      <div className="adm-foot">
        <button className="adm-btn adm-btn--ghost" onClick={reset} disabled={busy}>Reset this section to the original design</button>
        <button className="adm-btn adm-btn--gold" onClick={save} disabled={busy || !dirty}>Save changes</button>
      </div>
    </div>
  );
}
