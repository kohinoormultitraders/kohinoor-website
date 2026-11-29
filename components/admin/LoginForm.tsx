"use client";

import { useState, type FormEvent } from "react";

export function LoginForm() {
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true);
    setError("");
    const password = String(new FormData(e.currentTarget).get("password") ?? "");
    const res = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    }).catch(() => null);
    if (res?.ok) {
      window.location.href = "/admin";
      return;
    }
    const json = res ? await res.json().catch(() => ({})) : {};
    setError(json.error || "Could not reach the server.");
    setBusy(false);
  }

  return (
    <form onSubmit={onSubmit} className="adm-login__form">
      <label className="adm-label" htmlFor="pw">Password</label>
      <input id="pw" name="password" type="password" className="adm-input" autoFocus required autoComplete="current-password" />
      {error && <p className="adm-alert">{error}</p>}
      <button className="adm-btn adm-btn--gold" disabled={busy}>{busy ? "Signing in…" : "Sign in"}</button>
    </form>
  );
}
