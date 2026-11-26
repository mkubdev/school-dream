import type { ElementType, ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Colonne de page : une seule largeur (1120 px) et une seule gouttière pour tout le site. */
export function Container({
  as: Tag = "div",
  className,
  children,
}: {
  as?: ElementType;
  className?: string;
  children: ReactNode;
}) {
  return (
    <Tag className={cn("mx-auto w-full max-w-page px-6", className)}>
      {children}
    </Tag>
  );
}
