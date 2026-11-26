import { Check } from "lucide-react";
import type { ReactNode } from "react";

export function Checklist({ items }: { items: ReactNode[] }) {
  return (
    <ul className="mt-6 grid gap-3.5">
      {items.map((item, i) => (
        <li key={i} className="flex items-start gap-3 text-ink-soft">
          <span
            aria-hidden="true"
            className="flex size-6.5 flex-none items-center justify-center rounded-full bg-green/14 text-green-ink"
          >
            <Check className="size-3.5" strokeWidth={3} />
          </span>
          {item}
        </li>
      ))}
    </ul>
  );
}
