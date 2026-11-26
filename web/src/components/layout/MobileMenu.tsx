"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import type { NavItem } from "@/components/layout/nav";
import { cn } from "@/lib/utils";

/** Menu burger (< 1024 px) : panneau déroulé sous l'en-tête, refermé à chaque navigation. */
export function MobileMenu({ items }: { items: NavItem[] }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  // biome-ignore lint/correctness/useExhaustiveDependencies: refermer le menu quand la route change
  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const linkClass =
    "border-b border-line px-1 py-2.5 text-[0.95rem] text-ink-soft no-underline";

  return (
    <>
      <button
        type="button"
        aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
        aria-expanded={open}
        aria-controls="menu-mobile"
        onClick={() => setOpen((o) => !o)}
        className="inline-flex items-center rounded-lg border border-line px-2.5 py-2 text-ink lg:hidden"
      >
        {open ? <X className="size-5" /> : <Menu className="size-5" />}
      </button>

      <nav
        id="menu-mobile"
        aria-label="Navigation mobile"
        hidden={!open}
        className="absolute inset-x-0 top-full border-t border-b border-line bg-paper px-6 pt-1.5 pb-4 font-heading lg:hidden"
      >
        <ul className="flex flex-col">
          {items.map((item) => (
            <li key={item.href} className="flex flex-col">
              <Link
                href={item.href}
                className={cn(
                  linkClass,
                  pathname === item.href && "text-green-ink",
                )}
              >
                {item.label}
              </Link>
              {item.children?.map((child) => (
                <Link
                  key={child.href}
                  href={child.href}
                  className={cn(
                    "py-2 pl-4.5 text-[0.88rem] text-ink-soft no-underline",
                    pathname === child.href && "text-green-ink",
                  )}
                >
                  ↳ {child.label}
                </Link>
              ))}
            </li>
          ))}
          <li className="flex flex-col">
            <Link href="/faire-un-don" className={linkClass}>
              Faire un don
            </Link>
          </li>
        </ul>
      </nav>
    </>
  );
}
