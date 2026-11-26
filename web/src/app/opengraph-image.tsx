import { OG_CONTENT_TYPE, OG_SIZE, renderOgImage } from "@/lib/og/og-image";

export const alt = "Une école et des rêves — construire un collège au Burkina Faso";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function Image() {
  return renderOgImage({
    kicker: "Association loi 1901",
    title: "Construire un collège au Burkina Faso",
    highlight: "Burkina Faso",
    lead: "Pour ouvrir la voie aux rêves des enfants du village de Lao.",
    photo: "/images/collectif.jpg",
    titleSize: 60,
  });
}
