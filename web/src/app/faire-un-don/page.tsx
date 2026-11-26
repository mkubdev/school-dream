import { ButtonLink } from "@/components/shared/ButtonLink";
import { Kicker } from "@/components/shared/Kicker";
import { PageBanner } from "@/components/shared/PageBanner";
import { Section } from "@/components/shared/Section";
import { SupportCards } from "@/components/shared/SupportCards";
import { buildPageMeta } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const metadata = buildPageMeta({
  path: "/faire-un-don",
  title: "Faire un don",
  description:
    "Soutenez le collège de Lao au Burkina Faso : don en ligne sur HelloAsso, reçu fiscal automatique, 66 % de réduction d'impôt.",
});

export default function DonPage() {
  return (
    <>
      <PageBanner
        kicker="Chaque don compte"
        title="Faire un don"
        lead="Un reçu fiscal vous est transmis automatiquement, et nous vous tenons informés de la planification des travaux et des actions en cours."
      />
      <Section spacing="tight">
        <div className="relative overflow-hidden rounded-[26px] bg-linear-135 from-green to-green-dark px-6 py-16 text-center text-white after:absolute after:inset-0 after:bg-[radial-gradient(circle_at_85%_20%,rgb(224_167_46/35%),transparent_55%)] sm:px-12">
          <div className="relative z-10">
            <Kicker className="mb-5.5 border-white/30 bg-white/14 text-white">
              Objectif : rentrée 2027
            </Kicker>
            <h2 className="mx-auto mb-4 max-w-[24em] text-[clamp(1.6rem,3vw,2.2rem)] font-semibold leading-tight">
              Aidez-nous à faire grandir le projet et ouvrir une 3<sup>e</sup>{" "}
              classe dès la rentrée 2027
            </h2>
            <p className="mx-auto mb-7.5 max-w-[56ch] text-[1.02rem] text-[#dcefe2]">
              Chaque don nous rapproche de l'ouverture d'une troisième classe au
              collège de Lao.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <ButtonLink href={SITE.helloAsso} variant="gold">
                Faire un don sur HelloAsso
              </ButtonLink>
              <ButtonLink href="/contact" variant="ghost-light">
                Nous contacter
              </ButtonLink>
            </div>
          </div>
        </div>
        <div className="mt-14">
          <SupportCards />
        </div>
      </Section>
    </>
  );
}
