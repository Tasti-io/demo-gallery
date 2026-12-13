import type { ReactNode } from "react";

/** A small rounded label with the live dot. Status is text colour on a quiet ground, never a filled block. */
export function LiveChip({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-accent-soft px-2 py-0.5 text-[11.5px] font-semibold text-accent-text">
      <span className="live-dot" aria-hidden="true" />
      {children}
    </span>
  );
}
