import type { ReactNode } from "react";

/**
 * Was: inline text Rusty still had to confirm (dashed underline). Everything wrapped in it has
 * now been confirmed, so it renders as plain text. Keep wrapping new unconfirmed text in it
 * only together with a PLACEHOLDERS entry in lib/site.ts.
 */
export function Ph({ children }: { children: ReactNode; note?: string }) {
  return <>{children}</>;
}

/** Was: a "confirm with Rusty" tag. Hidden on the live site. */
export function PhTag(_props: { children?: ReactNode }) {
  return null;
}
