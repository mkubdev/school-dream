import Link from "next/link";
import { cn } from "@/lib/utils";

/** Onglets d'année de la page Actualités (liens, une URL par année). */
export function YearPills({
  years,
  current,
}: {
  years: string[];
  current: string;
}) {
  return (
    <nav aria-label="Années" className="mb-11 flex flex-wrap gap-2.5">
      {years.map((y) => (
        <Link
          key={y}
          href={`/actualites/${y}`}
          aria-current={y === current ? "page" : undefined}
          className={cn(
            "rounded-full border-[1.5px] px-5 py-2.25 font-heading text-[0.85rem] font-semibold no-underline",
            y === current
              ? "border-green bg-green text-white"
              : "border-line bg-card text-ink-soft hover:border-green hover:text-green-ink",
          )}
        >
          Actu {y}
        </Link>
      ))}
    </nav>
  );
}
