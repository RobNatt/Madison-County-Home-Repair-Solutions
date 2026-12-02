"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

declare global {
  interface Window {
    __revealOk?: boolean;
  }
}

/**
 * Reveals section headers once as they enter the viewport (design-system.md §7.3).
 * Re-runs on client-side navigation because the root layout persists between pages.
 * Sets window.__revealOk so the inline safety script in layout.tsx knows JS is alive.
 */
export function RevealObserver() {
  const pathname = usePathname();

  useEffect(() => {
    window.__revealOk = true;
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]:not(.is-in)"));
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            io.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.2 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);

  return null;
}
