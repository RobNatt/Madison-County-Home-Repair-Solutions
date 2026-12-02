"use client";

import { useEffect } from "react";
import { CONSENT_EVENT, readConsent, type Consent } from "@/lib/consent";
import { site } from "@/lib/site";

type Gtag = (...args: unknown[]) => void;
declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: Gtag;
    [key: `ga-disable-${string}`]: boolean | undefined;
  }
}

/**
 * Loads Google Analytics ONLY after the visitor taps "Allow" in the consent banner.
 * Before that, no script tag, no request to Google, no cookies.
 * Also reports taps on [data-event] links (click_to_call / click_to_text) once loaded.
 */
export function Analytics() {
  useEffect(() => {
    const id = site.analytics.gaId;
    if (!id) return;

    let loaded = false;

    const load = () => {
      window[`ga-disable-${id}`] = false;
      if (loaded) return;
      loaded = true;
      window.dataLayer = window.dataLayer || [];
      window.gtag = function gtag() {
        // gtag.js expects the arguments object itself
        // eslint-disable-next-line prefer-rest-params
        window.dataLayer!.push(arguments);
      };
      window.gtag("js", new Date());
      window.gtag("config", id, { anonymize_ip: true });
      const s = document.createElement("script");
      s.async = true;
      s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`;
      document.head.appendChild(s);
    };

    const revoke = () => {
      // Stop sending, and clear GA cookies that were set earlier.
      window[`ga-disable-${id}`] = true;
      const host = location.hostname.replace(/^www\./, "");
      for (const c of document.cookie.split(";")) {
        const name = c.split("=")[0].trim();
        if (name.startsWith("_ga")) {
          for (const domain of ["", `; domain=.${host}`]) {
            document.cookie = `${name}=; Max-Age=0; path=/${domain}`;
          }
        }
      }
    };

    if (readConsent() === "granted") load();

    const onConsent = (e: Event) => ((e as CustomEvent<Consent>).detail === "granted" ? load() : revoke());
    const onClick = (e: MouseEvent) => {
      const el = (e.target as Element | null)?.closest<HTMLElement>("[data-event]");
      if (el && loaded && window.gtag && !window[`ga-disable-${id}`]) {
        window.gtag("event", el.dataset.event, { link_url: el.getAttribute("href") ?? undefined });
      }
    };

    window.addEventListener(CONSENT_EVENT, onConsent);
    document.addEventListener("click", onClick, { capture: true });
    return () => {
      window.removeEventListener(CONSENT_EVENT, onConsent);
      document.removeEventListener("click", onClick, { capture: true });
    };
  }, []);

  return null;
}
