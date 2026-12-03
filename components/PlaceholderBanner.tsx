import { PLACEHOLDERS } from "@/lib/site";

/**
 * Preview banner listing what still needs Rusty's sign-off. One line on phones (tap to expand),
 * and it disappears once PLACEHOLDERS is empty, so the site can't quietly go live with a fake phone number.
 */
export function PlaceholderBanner() {
  if (PLACEHOLDERS.length === 0) return null;
  return (
    <details className="group border-b-2 border-dashed border-cedar bg-card text-base text-cedar">
      <summary className="mx-auto flex min-h-11 max-w-[1180px] cursor-pointer list-none items-center gap-2 px-4 sm:px-6 [&::-webkit-details-marker]:hidden">
        <strong>Preview:</strong>
        <span>{PLACEHOLDERS.length} {PLACEHOLDERS.length === 1 ? "item" : "items"} to confirm</span>
        <span aria-hidden="true" className="ml-auto transition-transform group-open:rotate-180">▾</span>
      </summary>
      <p className="mx-auto max-w-[1180px] px-4 pb-3 sm:px-6">
        Marked on the page with a dashed red underline or box: {PLACEHOLDERS.join(", ")}.
      </p>
    </details>
  );
}
