import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/shared/Container";
import { SITE } from "@/lib/site";

const COLUMNS = [
  {
    title: "Le projet",
    links: [
      { href: "/projet-initial", label: "Projet initial" },
      { href: "/actualites", label: "Actualités" },
    ],
  },
  {
    title: "Association",
    links: [
      { href: "/nos-actions", label: "Nos actions" },
      { href: "/contact", label: "Contact" },
    ],
  },
  {
    title: "Nous soutenir",
    links: [
      { href: "/faire-un-don", label: "Faire un don" },
      { href: SITE.helloAsso, label: "HelloAsso" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-paper-alt pt-12 pb-7">
      <Container>
        <div className="flex flex-wrap items-start justify-between gap-6">
          <div className="flex items-center gap-3">
            <Image
              src="/images/logo.jpg"
              alt=""
              width={38}
              height={38}
              className="size-9.5 rounded-full object-cover"
            />
            <div>
              <p className="font-heading font-bold">{SITE.name}</p>
              <p className="text-[0.82rem] text-ink-soft">
                Association loi 1901 — créée en octobre 2024
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-14">
            {COLUMNS.map((col) => (
              <div key={col.title} className="text-[0.86rem] text-ink-soft">
                <h2 className="mb-3 text-[0.82rem] font-semibold uppercase tracking-[0.04em] text-ink">
                  {col.title}
                </h2>
                <ul>
                  {col.links.map((l) => (
                    <li key={l.href} className="mb-2">
                      {l.href.startsWith("http") ? (
                        <a
                          href={l.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-ink-soft no-underline hover:text-green-ink"
                        >
                          {l.label}
                        </a>
                      ) : (
                        <Link
                          href={l.href}
                          className="text-ink-soft no-underline hover:text-green-ink"
                        >
                          {l.label}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-9 flex flex-wrap justify-between gap-2 border-t border-line pt-5 text-[0.78rem] text-ink-soft">
          <span>
            © {new Date().getFullYear()} {SITE.name} — Chatillon d'Azergues,
            France
          </span>
          <span>
            Association d'intérêt général — dons éligibles à réduction d'impôt
          </span>
        </div>
      </Container>
    </footer>
  );
}
