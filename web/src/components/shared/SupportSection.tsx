import { Section } from "@/components/shared/Section";
import { SectionHead } from "@/components/shared/SectionHead";
import { SupportCards } from "@/components/shared/SupportCards";

/** Section « Pourquoi nous soutenir » (accueil et projet initial). */
export function SupportSection() {
  return (
    <Section tone="alt">
      <SectionHead
        kicker="Pourquoi nous soutenir"
        title="Participer activement à la résolution des inégalités mondiales"
        lead="Aider les autres peut être une source d'épanouissement personnel — et un moyen concret d'avoir un impact positif dans le monde."
      />
      <SupportCards />
    </Section>
  );
}
