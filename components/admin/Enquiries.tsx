"use client";

import { useState } from "react";
import type { Submission } from "@/lib/types";

export function Enquiries({ initial }: { initial: Submission[] }) {
  const [list, setList] = useState(initial);

  async function toggle(s: Submission) {
    setList((l) => l.map((x) => (x.id === s.id ? { ...x, read: !x.read } : x)));
    await fetch("/api/admin/enquiries", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: s.id, read: !s.read }),
    });
  }

  async function remove(s: Submission) {
    if (!confirm("Delete this request permanently?")) return;
    setList((l) => l.filter((x) => x.id !== s.id));
    await fetch(`/api/admin/enquiries?id=${encodeURIComponent(s.id)}`, { method: "DELETE" });
  }

  if (!list.length) return <p className="adm-muted">No requests yet.</p>;

  return (
    <div className="adm-enq">
      {list.map((s) => (
        <article key={s.id} className={"adm-enq__item" + (s.read ? "" : " is-new")}>
          <header>
            <time>{new Date(s.createdAt).toLocaleString()}</time>
            {!s.read && <b className="adm-badge">New</b>}
            <span className="adm-row adm-row--tight">
              <button className="adm-btn adm-btn--sm" onClick={() => toggle(s)}>{s.read ? "Mark as new" : "Mark as read"}</button>
              <button className="adm-btn adm-btn--sm adm-btn--danger" onClick={() => remove(s)}>Delete</button>
            </span>
          </header>
          <dl>
            {s.fields.map((f, i) => (
              <div key={i}>
                <dt>{f.label}</dt>
                <dd>{f.value || "—"}</dd>
              </div>
            ))}
          </dl>
        </article>
      ))}
    </div>
  );
}
