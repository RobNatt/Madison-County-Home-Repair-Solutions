import Image from "next/image";
import { site } from "@/lib/site";

/**
 * Elk / trout marks from the business card (design-system.md §5): decorative, 20–40px, one per
 * screen at most, never animated. Renders nothing until a traced SVG is set in lib/site.ts.
 */
export function AccentMark({ kind, size = 28, className = "" }: { kind: "elk" | "trout"; size?: number; className?: string }) {
  const src = site.marks[kind];
  if (!src) return null;
  return <Image src={src} alt="" aria-hidden="true" width={size} height={size} className={className} />;
}
