import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Pastille de surtitre (capitales vertes sur fond teinté). */
export function Kicker({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border border-green/30 bg-green/12 px-3.5 py-1.5 font-heading text-[0.78rem] font-semibold uppercase tracking-[0.03em] text-green-ink",
        className,
      )}
    >
      {children}
    </span>
  );
}
