import Image from "next/image";
import { ButtonLink } from "@/components/shared/ButtonLink";
import { Section } from "@/components/shared/Section";
import { SectionHead } from "@/components/shared/SectionHead";
import type { Partenaire } from "@/lib/sanity-queries";
import { urlFor } from "@/lib/sanity-image";

/** « Ils nous soutiennent » : logos des partenaires gérés dans Sanity. */
export function Partners({ partners }: { partners: Partenaire[] }) {
  if (!partners.length) return null;

  return (
    <Section id="partenaires">
      <SectionHead
        kicker="Merci à nos partenaires"
        title="Ils nous soutiennent"
        lead="Entreprises et artisans qui s'engagent à nos côtés pour construire le collège de Lao."
      />
      <ul className="mt-9 flex flex-wrap justify-center gap-4">
        {partners.map((p) => {
          const label = p.activity ? `${p.name} — ${p.activity}` : p.name;
          const logo = (
            <Image
              src={urlFor(p.logo).width(400).fit("max").url()}
              alt={`Logo ${label}`}
              width={p.logo.dimensions?.width ?? 400}
              height={p.logo.dimensions?.height ?? 200}
              sizes="200px"
              className="size-full object-contain"
            />
          );
          return (
            <li
              key={p._id}
              title={label}
              className="flex h-26 basis-[calc(50%-8px)] items-center justify-center rounded-card border border-line bg-white p-3 transition-[transform,box-shadow] duration-200 hover:-translate-y-0.75 hover:shadow-soft sm:h-31 sm:flex-[0_1_200px] sm:p-4"
            >
              {p.url ? (
                <a
                  href={p.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex size-full items-center justify-center"
                >
                  {logo}
                </a>
              ) : (
                logo
              )}
            </li>
          );
        })}
      </ul>
      <div className="mt-9 text-center">
        <p className="mb-3.5 text-ink-soft">
          Votre entreprise souhaite rejoindre l'aventure ?
        </p>
        <ButtonLink href="/contact" variant="ghost">
          Devenir partenaire
        </ButtonLink>
      </div>
    </Section>
  );
}
