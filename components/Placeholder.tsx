import type { ReactNode } from "react";

/** Inline text that Rusty still has to confirm. Dashed cedar underline + tooltip. */
export function Ph({ children, note = "Placeholder: confirm with Rusty" }: { children: ReactNode; note?: string }) {
  return (
    <span className="placeholder-mark" title={note} data-placeholder>
      {children}
    </span>
  );
}

/** Small tag for a block of content that needs confirming. */
export function PhTag({ children = "Placeholder: confirm with Rusty" }: { children?: ReactNode }) {
  return (
    <span className="text-label inline-block rounded-sm border border-dashed border-cedar px-2 py-1 text-cedar" data-placeholder>
      {children}
    </span>
  );
}
