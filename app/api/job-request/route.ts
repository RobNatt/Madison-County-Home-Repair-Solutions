import { NextResponse } from "next/server";

/**
 * Receives the Home-page job form and forwards it as JSON to JOB_FORM_WEBHOOK_URL
 * (the Inbound Webhook trigger on the "Website Lead - Confirm and Notify" workflow
 * in Rusty's GHL sub-account). That workflow creates the contact, texts the lead to
 * confirm their name, and pings Rusty when they reply yes.
 *
 * Until JOB_FORM_WEBHOOK_URL is set this returns 503, and the form tells the visitor
 * it didn't send and offers to text the details instead. Leads are never silently dropped.
 */
const FIELDS = ["name", "phone", "town", "job", "when"] as const;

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

  const payload: Record<string, string> = {};
  for (const key of FIELDS) {
    const v = data.get(key);
    if (typeof v !== "string" || !v.trim()) {
      return NextResponse.json({ error: "Please fill in every field." }, { status: 400 });
    }
    payload[key] = v.trim().slice(0, 2000);
  }
  const [first, ...rest] = payload.name.split(/\s+/);
  const body = {
    ...payload,
    first_name: first,
    last_name: rest.join(" "),
    // The form states that sending it consents to texts (one-line notice, no checkboxes), so every submission consents.
    sms_consent_service: "yes",
    sms_consent_marketing: "yes",
    source: "Website job form",
    submitted_at: new Date().toISOString(),
  };

  try {
    const res = await fetch(webhook, {
      method: "POST",
      body: JSON.stringify(body),
      headers: { "Content-Type": "application/json", Accept: "application/json" },
    });
    if (!res.ok) throw new Error(`Webhook responded ${res.status}`);
  } catch (err) {
    console.error("job-request forward failed", err);
    return NextResponse.json({ error: "The form couldn't be delivered." }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
