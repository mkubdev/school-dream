import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

const TONE = {
  done: "bg-green/16 text-green-ink",
  progress: "bg-gold/22 text-gold-ink",
  next: "bg-red/14 text-red",
} as const;

export type PillTone = keyof typeof TONE;

/** Étiquette arrondie (étape franchie, en cours, à venir). */
export function Pill({
  tone = "done",
  className,
  children,
}: {
  tone?: PillTone;
  className?: string;
  children: ReactNode;
}) {
  return (
    <span
      className={cn(
        "inline-block rounded-full px-2.5 py-0.75 font-heading text-[0.7rem] font-bold normal-case tracking-normal",
        TONE[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
