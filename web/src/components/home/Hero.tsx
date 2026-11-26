import Image from "next/image";
import { ButtonLink } from "@/components/shared/ButtonLink";
import { Container } from "@/components/shared/Container";
import { Kicker } from "@/components/shared/Kicker";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-[radial-gradient(circle_at_15%_12%,color-mix(in_srgb,var(--gold)_18%,transparent),transparent_45%),linear-gradient(180deg,var(--paper-alt),var(--paper)_70%)] pt-16 pb-22">
      <Container className="grid items-center gap-14 md:grid-cols-[1.05fr_0.95fr]">
        <div>
          <Kicker className="mb-5.5">
            <span aria-hidden="true">●</span> Ouverture du collège — rentrée
            2026
          </Kicker>
          <h1 className="mb-5.5 text-[clamp(2.1rem,4.4vw,3.4rem)] font-semibold leading-[1.12] tracking-[-0.01em]">
            Construire un collège au{" "}
            <em className="text-green-ink not-italic">Burkina&nbsp;Faso</em>,
            ouvrir la voie à leurs rêves.
          </h1>
          <p className="mb-8.5 max-w-[52ch] text-[1.14rem] text-ink-soft">
            Une école et des rêves est une jeune association qui mobilise des
            fonds pour construire un collège dans une zone rurale défavorisée, à
            30&nbsp;km de Ouagadougou, pour donner à des dizaines d'enfants un
            accès à une éducation de qualité au-delà du primaire.
          </p>
          <div className="flex flex-wrap gap-3.5">
            <ButtonLink href="/faire-un-don">Soutenir le projet</ButtonLink>
            <ButtonLink href="/projet-initial" variant="ghost">
              Découvrir le projet
            </ButtonLink>
          </div>
        </div>

        <div className="relative">
          <div className="relative aspect-[5/4.1] overflow-hidden rounded-[22px] shadow-soft">
            <Image
              src="/images/collectif.jpg"
              alt="Les membres fondateurs devant leur banderole Projet Humanitaire"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 520px"
              className="object-cover"
            />
          </div>
          <div className="absolute -bottom-6 left-5 flex max-w-[88%] items-center gap-3.5 rounded-2xl border border-line bg-card px-5 py-4 shadow-soft">
            <span
              aria-hidden="true"
              className="size-3 flex-none rounded-full bg-gold shadow-[0_0_0_5px_color-mix(in_srgb,var(--gold)_25%,transparent)]"
            />
            <p className="leading-snug">
              <b className="block font-heading text-[0.95rem]">
                Créée en octobre 2024
              </b>
              <span className="text-[0.84rem] text-ink-soft">
                Des membres unis entre la France et le Burkina Faso
              </span>
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
