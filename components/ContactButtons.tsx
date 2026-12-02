import { site, smsHref, telHref } from "@/lib/site";
import { PhoneIcon, TextIcon } from "./Icons";

type Tone = "light" | "navy";

const base =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-sm px-5 py-3 font-semibold leading-tight transition-colors duration-150";

/** The main button on every page (design-system.md §6.2, updated: Text is primary). */
export function TextButton({ label = "Text Rusty about a job", className = "" }: { label?: string; className?: string }) {
  return (
    <a href={smsHref()} data-event="click_to_text" className={`${base} bg-gold text-navy hover:bg-gold-hover ${className}`}>
      <TextIcon />
      {label}
    </a>
  );
}

/** Tap-to-call, always beside the Text button. */
export function CallButton({ tone = "light", className = "", showNumber = true }: { tone?: Tone; className?: string; showNumber?: boolean }) {
  const toneCls =
    tone === "navy"
      ? "border-2 border-gold-light text-paper hover:bg-navy-600"
      : "border-2 border-navy text-navy hover:bg-navy hover:text-paper";
  return (
    <a href={telHref} data-event="click_to_call" className={`${base} ${toneCls} ${className}`}>
      <PhoneIcon />
      <span>
        Call{" "}
        {showNumber ? (
          <span className={`whitespace-nowrap tabular-nums ${site.phone.placeholder ? "placeholder-mark" : ""}`}>{site.phone.display}</span>
        ) : (
          "Rusty"
        )}
      </span>
    </a>
  );
}

/** Text + Call pair used in heroes and closing bands. */
export function ContactPair({ tone = "light", className = "" }: { tone?: Tone; className?: string }) {
  return (
    <div className={`flex flex-col gap-3 sm:flex-row sm:flex-wrap ${className}`}>
      <TextButton />
      <CallButton tone={tone} />
    </div>
  );
}
