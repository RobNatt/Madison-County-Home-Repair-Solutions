"use client";

import { useEffect, useRef, useState } from "react";
import { CONSENT_EVENT, OPEN_CHOICES_EVENT, readConsent, writeConsent, type Consent } from "@/lib/consent";
import { site } from "@/lib/site";

/**
 * Asks before any analytics loads. Only shown when an analytics ID is configured.
 * Both choices get the same weight: no pre-ticked boxes, no "accept" that's bigger than "no".
 */
export function ConsentBanner() {
  const [open, setOpen] = useState(false);
  const firstBtn = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!site.analytics.gaId) return;
    if (readConsent() === null) setOpen(true);
    const reopen = () => {
      setOpen(true);
      requestAnimationFrame(() => firstBtn.current?.focus());
    };
    const close = () => setOpen(false);
    window.addEventListener(OPEN_CHOICES_EVENT, reopen);
    window.addEventListener(CONSENT_EVENT, close);
    return () => {
      window.removeEventListener(OPEN_CHOICES_EVENT, reopen);
      window.removeEventListener(CONSENT_EVENT, close);
    };
  }, []);

  if (!open) return null;

  const choose = (c: Consent) => writeConsent(c);
  const btn = "min-h-12 flex-1 rounded-sm px-4 py-2 font-semibold transition-colors sm:flex-none sm:px-6";

  return (
    <section
      role="region"
      aria-label="Privacy choices"
      className="on-navy fixed inset-x-0 bottom-0 z-40 border-t-4 border-gold bg-navy-deep text-paper shadow-none"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      <div className="mx-auto flex max-w-[1180px] flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:gap-6 sm:px-6">
        <p className="text-base leading-snug sm:flex-1">
          <strong className="font-display text-paper">Mind if we count visits?</strong>{" "}
          <span className="text-paper/90">
            With your OK, Google Analytics counts visits and taps on Call or Text. Nothing loads unless you allow it.
          </span>
        </p>
        <div className="flex gap-3">
          <button ref={firstBtn} type="button" onClick={() => choose("denied")} className={`${btn} border-2 border-gold-light text-paper hover:bg-navy-600`}>
            No thanks
          </button>
          <button type="button" onClick={() => choose("granted")} className={`${btn} border-2 border-gold-light text-paper hover:bg-navy-600`}>
            Allow
          </button>
        </div>
      </div>
    </section>
  );
}

/** Footer link to change the choice later. Renders nothing when analytics isn't configured. */
export function PrivacyChoicesLink({ className = "" }: { className?: string }) {
  if (!site.analytics.gaId) return null;
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event(OPEN_CHOICES_EVENT))}
      className={`inline-flex min-h-11 items-center underline underline-offset-4 ${className}`}
    >
      Privacy choices
    </button>
  );
}
