import type { ComponentProps } from "react";
import { Container } from "@/components/shared/Container";
import { cn } from "@/lib/utils";

const SPACING = {
  default: "py-14 md:py-22",
  tight: "py-14",
} as const;

/**
 * Bande de section. `tone="alt"` passe sur le papier plus soutenu
 * (alternance de la maquette) ; `spacing="tight"` pour la section qui suit
 * un bandeau de page.
 */
export function Section({
  tone = "default",
  spacing = "default",
  containerClassName,
  className,
  children,
  ...rest
}: {
  tone?: "default" | "alt";
  spacing?: keyof typeof SPACING;
  containerClassName?: string;
} & ComponentProps<"section">) {
  return (
    <section
      className={cn(
        tone === "alt" && "bg-paper-alt",
        SPACING[spacing],
        className,
      )}
      {...rest}
    >
      <Container className={containerClassName}>{children}</Container>
    </section>
  );
}
