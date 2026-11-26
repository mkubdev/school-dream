import type { ReactNode } from "react";
import { Kicker } from "@/components/shared/Kicker";
import { cn } from "@/lib/utils";

/** En-tête de section : surtitre, titre h2, chapô. Centré par défaut. */
export function SectionHead({
  kicker,
  title,
  lead,
  align = "center",
  className,
}: {
  kicker?: string;
  title: ReactNode;
  lead?: ReactNode;
  align?: "center" | "start";
  className?: string;
}) {
  const centered = align === "center";
  return (
    <div
      className={cn(
        "mb-11",
        centered ? "mx-auto mb-12 max-w-160 text-center" : "text-left",
        className,
      )}
    >
      {kicker && <Kicker className="mb-4">{kicker}</Kicker>}
      <h2 className="mb-3.5 text-[clamp(1.6rem,3vw,2.3rem)] font-semibold leading-tight tracking-[-0.01em]">
        {title}
      </h2>
      {lead && (
        <p
          className={cn(
            "text-[1.02rem] text-ink-soft",
            !centered && "max-w-[70ch]",
          )}
        >
          {lead}
        </p>
      )}
    </div>
  );
}
