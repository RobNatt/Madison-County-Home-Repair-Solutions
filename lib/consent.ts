/**
 * Visitor consent for analytics. Stored in localStorage only, so nothing is set until they choose.
 * Bump CONSENT_VERSION if what's collected changes, to ask everyone again.
 */
export type Consent = "granted" | "denied";

const KEY = "mchrs-consent";
const CONSENT_VERSION = 1;
export const CONSENT_EVENT = "mchrs:consent";
export const OPEN_CHOICES_EVENT = "mchrs:open-privacy-choices";

export function readConsent(): Consent | null {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as { v: number; c: Consent };
    return parsed.v === CONSENT_VERSION ? parsed.c : null;
  } catch {
    return null;
  }
}

export function writeConsent(c: Consent) {
  try {
    localStorage.setItem(KEY, JSON.stringify({ v: CONSENT_VERSION, c, at: new Date().toISOString() }));
  } catch {
    /* private mode: choice lasts for this page view only */
  }
  window.dispatchEvent(new CustomEvent<Consent>(CONSENT_EVENT, { detail: c }));
}

export function openPrivacyChoices() {
  window.dispatchEvent(new Event(OPEN_CHOICES_EVENT));
}
