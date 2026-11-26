export type NavItem = {
  href: string;
  label: string;
  children?: { href: string; label: string }[];
};

/** Menu principal. Les sous-entrées « Actu AAAA » viennent des années présentes dans Sanity. */
export function buildNav(years: string[]): NavItem[] {
  return [
    {
      href: "/actualites",
      label: "Actualités",
      children: years.map((y) => ({
        href: `/actualites/${y}`,
        label: `Actu ${y}`,
      })),
    },
    { href: "/projet-initial", label: "Projet initial" },
    { href: "/nos-actions", label: "Nos actions" },
    { href: "/contact", label: "Contact" },
  ];
}
