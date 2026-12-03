"use client";

import Link from "next/link";
import { useId, useState, type FormEvent } from "react";
import { site, smsHref } from "@/lib/site";

const HOW_SOON = ["As soon as possible", "Within a couple weeks", "Within a month or two", "No rush, just planning"] as const;
type Status =
  | { kind: "idle" }
  | { kind: "sending" }
  | { kind: "sent" }
  | { kind: "fallback"; body: string }
  | { kind: "error"; message: string };

/**
 * Short job form near the top of Home (name, phone, town, what needs fixing, how soon).
 * Posts to /api/job-request. If that endpoint isn't wired to a destination yet, it says so
 * and offers to send the same details as a text, so a lead is never silently dropped.
 */
export function JobForm() {
  const id = useId();
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const summary = [
      `Hi Rusty, it's ${data.get("name")} (${data.get("phone")}) in ${data.get("town")}.`,
      `${data.get("job")}`,
      `How soon: ${data.get("when")}`,
    ].join("\n");

    setStatus({ kind: "sending" });
    try {
      const res = await fetch("/api/job-request", { method: "POST", body: data });
      if (res.ok) {
        setStatus({ kind: "sent" });
        form.reset();
      } else if (res.status === 503) {
        setStatus({ kind: "fallback", body: summary });
      } else {
        const json = (await res.json().catch(() => null)) as { error?: string } | null;
        setStatus({ kind: "error", message: json?.error ?? "Something went wrong sending the form." });
      }
    } catch {
      setStatus({ kind: "fallback", body: summary });
    }
  }

  if (status.kind === "sent") {
    return (
      <div role="status" className="rounded-md border border-line bg-card p-6">
        <p className="font-display text-xl font-bold text-moss">Got it. Rusty has your job.</p>
        <p className="mt-2 text-graphite">
          If it&apos;s urgent, text or call him too:{" "}
          <a href={smsHref()} className="font-semibold text-navy underline">
            <span className={`whitespace-nowrap ${site.phone.placeholder ? "placeholder-mark" : ""}`}>{site.phone.display}</span>
          </a>
          .
        </p>
      </div>
    );
  }

  const field =
    "mt-1 block w-full rounded-sm border border-border bg-card px-3 py-3 text-lg text-ink placeholder:text-graphite/70 focus:border-navy focus:outline-3 focus:outline-offset-0 focus:outline-navy";
  const label = "block font-semibold text-ink";

  return (
    <form onSubmit={onSubmit} aria-labelledby={`${id}-title`} className="rounded-md border border-line bg-card p-5 sm:p-6">
      <h2 id={`${id}-title`} className="font-display text-2xl font-bold">
        Tell Rusty what needs fixing
      </h2>
      <p className="mt-1 text-base text-graphite">Takes a minute. He&apos;ll get back to you by phone, or by text if you tick the box below.</p>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor={`${id}-name`} className={label}>Name</label>
          <input id={`${id}-name`} name="name" required autoComplete="name" className={field} />
        </div>
        <div>
          <label htmlFor={`${id}-phone`} className={label}>Phone</label>
          <input id={`${id}-phone`} name="phone" type="tel" required autoComplete="tel" inputMode="tel" className={field} />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor={`${id}-town`} className={label}>Town</label>
          <select id={`${id}-town`} name="town" required defaultValue="" className={field}>
            <option value="" disabled>Pick your town</option>
            {site.towns.value.map((t) => (
              <option key={t}>{t}</option>
            ))}
            <option>Somewhere else nearby</option>
          </select>
        </div>
        <div className="sm:col-span-2">
          <label htmlFor={`${id}-job`} className={label}>What needs fixing?</label>
          <textarea
            id={`${id}-job`}
            name="job"
            required
            rows={3}
            placeholder="e.g. Back door sticks and the trim around it is rotting"
            className={field}
          />
        </div>
        <fieldset className="sm:col-span-2">
          <legend className={label}>How soon?</legend>
          <div className="mt-2 grid gap-2 sm:grid-cols-2">
            {HOW_SOON.map((opt, i) => (
              <label
                key={opt}
                className="flex min-h-12 cursor-pointer items-center gap-3 rounded-sm border border-border bg-card px-3 has-[:checked]:border-navy has-[:checked]:bg-paper"
              >
                <input type="radio" name="when" value={opt} required defaultChecked={i === 1} className="size-5 accent-navy" />
                <span className="text-base">{opt}</span>
              </label>
            ))}
          </div>
        </fieldset>
      </div>

      <p className="mt-5 text-base text-graphite">
        Got photos? Text them to Rusty after you send this.
      </p>
      <div className="mt-4 space-y-3 text-sm text-graphite">
        <label className="flex items-start gap-3">
          <input type="checkbox" name="sms_consent_service" value="yes" className="mt-1 size-5 shrink-0 accent-navy" />
          <span>
            I agree to receive transactional text messages from Russel &ldquo;Rusty&rdquo; Wiseman ({site.name}) about this job request,
            scheduling and follow-up at the number above. Message frequency varies. Msg &amp; data rates may apply. Reply HELP for help,
            STOP to opt out.
          </span>
        </label>
        <label className="flex items-start gap-3">
          <input type="checkbox" name="sms_consent_marketing" value="yes" className="mt-1 size-5 shrink-0 accent-navy" />
          <span>
            I agree to receive occasional promotional text messages from Russel &ldquo;Rusty&rdquo; Wiseman ({site.name}) asking if I have more
            work, and asking for a review. Message frequency varies. Msg &amp; data rates may apply. Reply HELP for help, STOP to opt out.
          </span>
        </label>
        <p>
          Both boxes are optional. You don&apos;t have to agree to texts to send a job request; Rusty will call you
          instead. See our <Link href="/privacy" className="underline">Privacy Policy</Link> and{" "}
          <Link href="/terms" className="underline">Terms</Link>. We never share your number or text consent with
          anyone.
        </p>
      </div>

      {/* Navy, not gold: gold is reserved for the main "Text Rusty" action (design-system.md §6.7) */}
      <button
        type="submit"
        disabled={status.kind === "sending"}
        className="mt-6 inline-flex min-h-12 w-full items-center justify-center rounded-sm bg-navy px-5 py-3 font-semibold text-paper transition-colors hover:bg-navy-600 disabled:opacity-60 sm:w-auto"
      >
        {status.kind === "sending" ? "Sending…" : "Send to Rusty"}
      </button>

      <div aria-live="polite">
        {status.kind === "error" && <p className="mt-3 font-semibold text-cedar">{status.message} Please text or call Rusty instead.</p>}
        {status.kind === "fallback" && (
          <div className="mt-4 rounded-sm border-2 border-cedar p-4">
            <p className="font-semibold text-cedar">The form isn&apos;t connected yet, so this didn&apos;t send.</p>
            <a href={smsHref(status.body)} className="mt-2 inline-block font-semibold text-navy underline">
              Send these details to Rusty as a text instead
            </a>
          </div>
        )}
      </div>

      <p className="mt-4 text-base text-graphite">
        Rather just talk?{" "}
        <a href={smsHref()} data-event="click_to_text" className="font-semibold text-navy underline">Text</a> or{" "}
        <a href={`tel:${site.phone.e164}`} data-event="click_to_call" className="font-semibold text-navy underline">call</a>{" "}
        Rusty at <span className={`whitespace-nowrap tabular-nums ${site.phone.placeholder ? "placeholder-mark" : ""}`}>{site.phone.display}</span>.
      </p>
    </form>
  );
}
