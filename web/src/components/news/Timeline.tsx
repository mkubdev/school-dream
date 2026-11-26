import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Frise verticale (filet à gauche, pastille par entrée). */
export function Timeline({ children }: { children: ReactNode }) {
  return (
    <ol className="relative space-y-13 pl-9 before:absolute before:top-1.5 before:bottom-1.5 before:left-2.25 before:w-0.5 before:bg-line">
      {children}
    </ol>
  );
}

export function TimelineItem({
  date,
  tag,
  title,
  upcoming = false,
  children,
}: {
  date: string;
  tag?: ReactNode;
  title: ReactNode;
  upcoming?: boolean;
  children: ReactNode;
}) {
  return (
    <li className="relative">
      <span
        aria-hidden="true"
        className={cn(
          "absolute top-1 -left-8.75 size-4.5 rounded-full border-4 border-paper",
          upcoming ? "bg-gold" : "bg-green",
        )}
      />
      <article>
        <p className="mb-2 flex flex-wrap items-center gap-2.5 font-heading text-[0.78rem] font-bold uppercase tracking-[0.04em] text-green-ink">
          {date}
          {tag}
        </p>
        <h2 className="mb-2.5 text-[1.2rem] font-semibold leading-snug">
          {title}
        </h2>
        {children}
      </article>
    </li>
  );
}
