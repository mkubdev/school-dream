import Image from "next/image";
import Link from "next/link";
import { Section } from "@/components/shared/Section";
import { SectionHead } from "@/components/shared/SectionHead";

const TEASERS = [
  {
    href: "/actualites",
    image: "/images/teaser-actualites.jpg",
    alt: "Château d'eau installé sur le chantier",
    title: "Actualités du chantier",
    text: "Suivez, mois après mois, l'avancement des travaux à Lao depuis janvier 2026.",
    cta: "Voir les actualités",
  },
  {
    href: "/projet-initial",
    image: "/images/salle-de-classe.jpg",
    alt: "Salle de classe dans un village voisin",
    title: "Le projet initial",
    text: "Contexte, terrain, équipe, budget : toute l'histoire du projet et de ses porteurs.",
    cta: "Découvrir le projet",
  },
  {
    href: "/nos-actions",
    image: "/images/teaser-actions.jpg",
    alt: "Actions de sensibilisation et de collecte en France",
    title: "Nos actions en France",
    text: "Loto solidaire, soirée théâtre, écoles primaires... nos événements pour faire avancer le projet.",
    cta: "Voir nos actions",
  },
];

export function Teasers() {
  return (
    <Section>
      <SectionHead
        kicker="Suivre le projet"
        title="Tout savoir, tout suivre"
        lead="Le contexte, le chantier et notre vie associative en France — trois façons de suivre l'aventure."
      />
      <div className="grid gap-6 md:grid-cols-3">
        {TEASERS.map((t) => (
          <Link
            key={t.href}
            href={t.href}
            className="group block overflow-hidden rounded-panel border border-line bg-card text-ink no-underline shadow-soft transition-transform hover:-translate-y-0.5"
          >
            <div className="relative aspect-16/10 overflow-hidden">
              <Image
                src={t.image}
                alt={t.alt}
                fill
                sizes="(max-width: 768px) 100vw, 360px"
                className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </div>
            <div className="p-5.5">
              <h3 className="mb-2 text-[1.05rem] font-semibold">{t.title}</h3>
              <p className="mb-3.5 text-[0.9rem] text-ink-soft">{t.text}</p>
              <span className="font-heading text-[0.84rem] font-bold text-green-ink">
                {t.cta} <span aria-hidden="true">→</span>
              </span>
            </div>
          </Link>
        ))}
      </div>
    </Section>
  );
}
