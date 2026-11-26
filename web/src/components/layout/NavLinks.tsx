"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { NavItem } from "@/components/layout/nav";
import { cn } from "@/lib/utils";

const linkClass =
  "whitespace-nowrap rounded-lg px-3 py-2.5 text-ink-soft no-underline hover:bg-green/8 hover:text-green-ink";

/**
 * Navigation desktop. Le sous-menu s'ouvre au survol et au focus clavier
 * (`focus-within`) : ce sont de simples liens, pas besoin de logique JS.
 */
export function NavLinks({ items }: { items: NavItem[] }) {
  const pathname = usePathname();
  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  return (
    <nav
      aria-label="Navigation principale"
      className="hidden items-center gap-2 font-heading text-[0.92rem] font-medium lg:flex"
    >
      {items.map((item) =>
        item.children?.length ? (
          <div key={item.href} className="group relative">
            <Link
              href={item.href}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={cn(
                linkClass,
                "block",
                isActive(item.href) && "text-green-ink",
              )}
            >
              {item.label}
            </Link>
            <div className="invisible absolute top-full left-0 pt-1 opacity-0 transition-opacity group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
              <ul className="min-w-47.5 rounded-xl border border-line bg-card p-2 shadow-soft">
                {item.children.map((child) => (
                  <li key={child.href}>
                    <Link
                      href={child.href}
                      aria-current={
                        pathname === child.href ? "page" : undefined
                      }
                      className="block rounded-lg px-3 py-2.5 text-[0.88rem] text-ink-soft no-underline hover:bg-paper-alt hover:text-green-ink"
                    >
                      {child.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ) : (
          <Link
            key={item.href}
            href={item.href}
            aria-current={isActive(item.href) ? "page" : undefined}
            className={cn(linkClass, isActive(item.href) && "text-green-ink")}
          >
            {item.label}
          </Link>
        ),
      )}
    </nav>
  );
}
