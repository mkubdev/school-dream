import { OG_CONTENT_TYPE, OG_SIZE, renderOgImage } from "@/lib/og/og-image";

export const alt = "Projet initial — Une école et des rêves";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function Image() {
  return renderOgImage({
    kicker: "Le dossier du projet",
    title: "Projet initial",
    lead: "Contexte, terrain, équipe et budget du collège de Lao, à 30 km de Ouagadougou.",
    photo: "/images/salle-de-classe.jpg",
  });
}
