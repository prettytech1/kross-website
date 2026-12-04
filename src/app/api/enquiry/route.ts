import { NextResponse } from "next/server";
import { validateEnquiry, type Enquiry } from "@/lib/enquiry";

/**
 * POST /api/enquiry — validates the enquiry and emails it via Resend.
 *
 * Required environment variables (see .env.example):
 *   RESEND_API_KEY      — from resend.com → API Keys
 *   ENQUIRY_TO_EMAIL    — where enquiries should arrive
 *   ENQUIRY_FROM_EMAIL  — a sender on a domain you've verified in Resend,
 *                         e.g. "Kross Website <enquiries@yourdomain.com>"
 */

const MIN_FILL_MS = 3000; // humans take longer than 3s to complete the form

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export async function POST(req: Request) {
  let body: Partial<Enquiry> & { website?: string; startedAt?: number };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "invalid_request" }, { status: 400 });
  }

  // Spam protection: hidden honeypot field + minimum fill time.
  // Bots get a quiet "success" so they don't retry.
  if (body.website || (body.startedAt && Date.now() - body.startedAt < MIN_FILL_MS)) {
    return NextResponse.json({ ok: true });
  }

  const errors = validateEnquiry(body);
  if (Object.keys(errors).length) {
    return NextResponse.json({ ok: false, error: "validation", fields: errors }, { status: 422 });
  }

  const { RESEND_API_KEY, ENQUIRY_TO_EMAIL, ENQUIRY_FROM_EMAIL } = process.env;
  if (!RESEND_API_KEY || !ENQUIRY_TO_EMAIL || !ENQUIRY_FROM_EMAIL) {
    console.error("[enquiry] Email is not configured. Set RESEND_API_KEY, ENQUIRY_TO_EMAIL and ENQUIRY_FROM_EMAIL.");
    return NextResponse.json({ ok: false, error: "not_configured" }, { status: 503 });
  }

  const d = body as Enquiry;
  const rows: [string, string][] = [
    ["Name", d.fullName],
    ["Business", d.businessName || "—"],
    ["Email", d.email],
    ["Phone", d.phone || "—"],
    ["Service", d.service],
    ["Budget", d.budget],
    ["Preferred contact", d.contactMethod],
  ];
  const html = `
    <div style="font-family:Arial,sans-serif;max-width:600px">
      <h2 style="margin:0 0 16px">New project enquiry</h2>
      <table cellpadding="6" style="border-collapse:collapse">
        ${rows.map(([k, v]) => `<tr><td style="color:#666">${k}</td><td><strong>${esc(v.trim())}</strong></td></tr>`).join("")}
      </table>
      <h3 style="margin:24px 0 8px">Project description</h3>
      <p style="white-space:pre-wrap">${esc(d.description.trim())}</p>
    </div>`;

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: ENQUIRY_FROM_EMAIL,
        to: ENQUIRY_TO_EMAIL.split(",").map((s) => s.trim()),
        reply_to: d.email.trim(),
        subject: `New enquiry: ${d.service} — ${d.businessName || d.fullName}`,
        html,
      }),
    });
    if (!res.ok) {
      console.error("[enquiry] Resend error", res.status, await res.text());
      return NextResponse.json({ ok: false, error: "send_failed" }, { status: 502 });
    }
  } catch (err) {
    console.error("[enquiry] Network error", err);
    return NextResponse.json({ ok: false, error: "send_failed" }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
