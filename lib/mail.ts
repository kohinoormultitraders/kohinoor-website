import type { QuoteField } from "./types";

interface Field {
  label: string;
  value: string;
}

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

const EMAIL = /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/;

export function mailConfigured(): boolean {
  return Boolean(process.env.RESEND_API_KEY);
}

// Sends the new quote request to the owner through Resend (https://resend.com).
// Never throws: the request is already saved in the database, so a failed email
// must not make the visitor's form fail. Problems are written to the server log.
export async function sendQuoteEmail(opts: {
  fields: Field[];
  defs: QuoteField[];
  fallbackTo: string; // used when MAIL_TO is not set
  adminUrl: string;
}): Promise<{ sent: boolean; reason?: string }> {
  const key = process.env.RESEND_API_KEY;
  if (!key) return { sent: false, reason: "RESEND_API_KEY is not set" };

  const to = (process.env.MAIL_TO || opts.fallbackTo)
    .split(",")
    .map((s) => s.trim())
    .filter((s) => EMAIL.test(s));
  if (!to.length) return { sent: false, reason: "no valid recipient (set MAIL_TO)" };

  // Let "Reply" go straight to the customer if the form has an email field.
  const emailLabel = opts.defs.find((d) => d.type === "email")?.label;
  const candidate = emailLabel ? opts.fields.find((f) => f.label === emailLabel)?.value.trim() : "";
  const replyTo = candidate && EMAIL.test(candidate) ? candidate : undefined;

  const who =
    opts.fields.find((f) => /name/i.test(f.label) && f.value)?.value ||
    opts.fields.find((f) => f.value)?.value ||
    "website";
  const subject = `New quote request: ${who}`.replace(/[\r\n]+/g, " ").slice(0, 120);

  const text =
    opts.fields.map((f) => `${f.label}: ${f.value || "-"}`).join("\n") +
    `\n\nOpen in admin: ${opts.adminUrl}`;
  const rows = opts.fields
    .map(
      (f) =>
        `<tr><td style="padding:8px 14px 8px 0;color:#6b6b62;vertical-align:top;white-space:nowrap"><b>${esc(f.label)}</b></td>` +
        `<td style="padding:8px 0;white-space:pre-wrap">${esc(f.value || "-")}</td></tr>`
    )
    .join("");
  const html =
    `<div style="font-family:Arial,sans-serif;font-size:15px;color:#1a1a1a;max-width:560px">` +
    `<h2 style="margin:0 0 12px;color:#b8860b">New quote request</h2>` +
    `<table style="border-collapse:collapse;width:100%">${rows}</table>` +
    `<p style="margin-top:20px"><a href="${esc(opts.adminUrl)}">Open in admin panel</a></p></div>`;

  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 8000);
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.MAIL_FROM || "Kohinoor Website <onboarding@resend.dev>",
        to,
        subject,
        text,
        html,
        ...(replyTo ? { reply_to: replyTo } : {}),
      }),
      signal: ctrl.signal,
    });
    if (!res.ok) {
      const reason = `Resend ${res.status}: ${(await res.text().catch(() => "")).slice(0, 300)}`;
      console.error("[mail] could not send quote email:", reason);
      return { sent: false, reason };
    }
    return { sent: true };
  } catch (e) {
    const reason = e instanceof Error ? e.message : String(e);
    console.error("[mail] could not send quote email:", reason);
    return { sent: false, reason };
  } finally {
    clearTimeout(timer);
  }
}