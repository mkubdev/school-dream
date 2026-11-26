import Link from "next/link";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

const VARIANT = {
  primary:
    "bg-green text-white shadow-[0_8px_20px_-8px_rgb(10_107_61/55%)] hover:bg-green-dark",
  ghost: "border-line text-ink hover:border-green hover:text-green-ink",
  gold: "bg-gold text-[#2b1c00] shadow-[0_8px_20px_-8px_rgb(224_167_46/60%)]",
  "ghost-light":
    "border-white/50 text-white hover:border-white hover:bg-white/8",
} as const;

const SIZE = {
  md: "px-5.5 py-3 text-[0.92rem]",
  sm: "px-4 py-2.25 text-[0.82rem]",
} as const;

export const buttonClasses = (
  variant: keyof typeof VARIANT = "primary",
  size: keyof typeof SIZE = "md",
) =>
  cn(
    "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full border-[1.5px] border-transparent font-heading font-semibold no-underline transition-[transform,background-color,border-color,color] duration-150 hover:-translate-y-px",
    VARIANT[variant],
    SIZE[size],
  );

/**
 * Lien en forme de bouton. Les URL externes (http…) s'ouvrent dans un nouvel
 * onglet ; les chemins internes passent par `next/link`.
 */
export function ButtonLink({
  href,
  variant,
  size,
  className,
  children,
  ...rest
}: {
  href: string;
  variant?: keyof typeof VARIANT;
  size?: keyof typeof SIZE;
} & Omit<ComponentProps<"a">, "href">) {
  const classes = cn(buttonClasses(variant, size), className);
  if (href.startsWith("http")) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={classes}
        {...rest}
      >
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={classes} {...rest}>
      {children}
    </Link>
  );
}
