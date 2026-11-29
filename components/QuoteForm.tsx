"use client";

import { useState, type FormEvent } from "react";
import type { QuoteField } from "@/lib/types";

export function QuoteForm({
  fields,
  submitLabel,
  successMessage,
}: {
  fields: QuoteField[];
  submitLabel: string;
  successMessage: string;
}) {
  const [state, setState] = useState<"idle" | "sending" | "ok" | "error">("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const payload: { label: string; value: string }[] = fields.map((f, i) => ({
      label: f.label,
      value: String(data.get(`f${i}`) ?? ""),
    }));
    setState("sending");
    setError("");
    try {
      const res = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ fields: payload, website: String(data.get("website") ?? "") }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json.error || "Something went wrong. Please try again.");
      form.reset();
      setState("ok");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
      setState("error");
    }
  }

  return (
    <form className="qform" onSubmit={onSubmit} noValidate={false}>
      {fields.map((f, i) => {
        const id = `qf-${i}`;
        return (
          <div className="qfield" key={i}>
            <label htmlFor={id}>{f.label}</label>
            {f.type === "textarea" ? (
              <textarea id={id} name={`f${i}`} required={f.required} maxLength={3000} />
            ) : (
              <input
                id={id}
                name={`f${i}`}
                type={f.type}
                required={f.required}
                maxLength={300}
                autoComplete="off"
              />
            )}
          </div>
        );
      })}

      {/* honeypot: real visitors never see or fill this */}
      <div className="hp" aria-hidden="true">
        <label>
          Website
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <button className="btn" type="submit" disabled={state === "sending"}>
        {state === "sending" ? "Sending…" : submitLabel}
      </button>

      {state === "ok" && <p className="qform__msg qform__msg--ok">{successMessage}</p>}
      {state === "error" && <p className="qform__msg qform__msg--err">{error}</p>}
    </form>
  );
}
