"use client";

import { useId, useState, type FormEvent } from "react";
import { site, smsHref } from "@/lib/site";

const HOW_SOON = ["As soon as possible", "Within a couple weeks", "Within a month or two", "No rush, just planning"] as const;
const MAX_PHOTOS = 4;
const MAX_TOTAL_BYTES = 4 * 1024 * 1024; // keeps the request under typical host body limits

type Status =
  | { kind: "idle" }
  | { kind: "sending" }
  | { kind: "sent" }
  | { kind: "fallback"; body: string }
  | { kind: "error"; message: string };

/**
 * Short job form near the top of Home (name, phone, town, what needs fixing, photos, how soon).
 * Posts to /api/job-request. If that endpoint isn't wired to a destination yet, it says so
 * and offers to send the same details as a text, so a lead is never silently dropped.
 */
export function JobForm() {
  const id = useId();
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [photoNote, setPhotoNote] = useState<string | null>(null);

  function onPhotos(e: React.ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target.files ?? []);
    const total = files.reduce((n, f) => n + f.size, 0);
    if (files.length > MAX_PHOTOS) {
      setPhotoNote(`Please pick up to ${MAX_PHOTOS} photos. You can text Rusty more after.`);
      e.target.value = "";
    } else if (total > MAX_TOTAL_BYTES) {
      setPhotoNote("Those photos are too big to send here. Send the form without them, then text the photos to Rusty.");
      e.target.value = "";
    } else {
      setPhotoNote(files.length ? `${files.length} photo${files.length > 1 ? "s" : ""} attached` : null);
    }
  }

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
        setPhotoNote(null);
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
      <p className="mt-1 text-base text-graphite">Takes a minute. He&apos;ll get back to you by text or phone.</p>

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
        <div className="sm:col-span-2">
          <label htmlFor={`${id}-photos`} className={label}>
            Photos <span className="font-normal text-graphite">(optional, up to {MAX_PHOTOS})</span>
          </label>
          <input
            id={`${id}-photos`}
            name="photos"
            type="file"
            accept="image/*"
            multiple
            onChange={onPhotos}
            aria-describedby={`${id}-photo-note`}
            className="mt-1 block w-full text-base text-graphite file:mr-3 file:min-h-12 file:rounded-sm file:border-2 file:border-navy file:bg-transparent file:px-4 file:font-semibold file:text-navy hover:file:bg-navy hover:file:text-paper"
          />
          <p id={`${id}-photo-note`} aria-live="polite" className="mt-1 text-base text-graphite">
            {photoNote}
          </p>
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
