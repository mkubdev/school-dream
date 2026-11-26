import { ButtonLink } from "@/components/shared/ButtonLink";
import { Container } from "@/components/shared/Container";

export default function NotFound() {
  return (
    <Container className="py-24 text-center">
      <p className="mb-3 font-heading text-[0.85rem] font-bold uppercase tracking-[0.04em] text-green-ink">
        Erreur 404
      </p>
      <h1 className="mb-4 text-[clamp(1.8rem,3.4vw,2.6rem)] font-semibold">
        Cette page n'existe pas
      </h1>
      <p className="mb-8 text-ink-soft">
        Le lien est peut-être ancien, ou la page a été déplacée.
      </p>
      <ButtonLink href="/">Retour à l'accueil</ButtonLink>
    </Container>
  );
}
