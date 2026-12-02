import { NextResponse } from "next/server";

/**
 * Receives the Home-page job form and forwards it (photos included) to JOB_FORM_WEBHOOK_URL:
 * any service that accepts multipart form posts (Formspree, Zapier, Make, Basin...).
 *
 * PLACEHOLDER: until JOB_FORM_WEBHOOK_URL is set this returns 503, and the form tells the visitor
 * it didn't send and offers to text the details instead. Leads are never silently dropped.
 */
export async function POST(req: Request) {
  const webhook = process.env.JOB_FORM_WEBHOOK_URL;
  if (!webhook) {
    return NextResponse.json({ error: "Form destination not configured" }, { status: 503 });
  }

  let data: FormData;
  try {
    data = await req.formData();
  } catch {
    return NextResponse.json({ error: "Couldn't read the form." }, { status: 400 });
  }

  for (const key of ["name", "phone", "town", "job", "when"]) {
    const v = data.get(key);
    if (typeof v !== "string" || !v.trim()) {
      return NextResponse.json({ error: "Please fill in every field." }, { status: 400 });
    }
  }

  // Drop empty file inputs so the webhook doesn't receive a blank attachment.
  const out = new FormData();
  for (const [key, value] of data.entries()) {
    if (value instanceof File && value.size === 0) continue;
    out.append(key, value);
  }
  out.append("_subject", `New job request: ${data.get("town")}`);

  try {
    const res = await fetch(webhook, { method: "POST", body: out, headers: { Accept: "application/json" } });
    if (!res.ok) throw new Error(`Webhook responded ${res.status}`);
  } catch (err) {
    console.error("job-request forward failed", err);
    return NextResponse.json({ error: "The form couldn't be delivered." }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
