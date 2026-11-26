import { OG_CONTENT_TYPE, OG_SIZE, renderOgImage } from "@/lib/og/og-image";

export const alt = "Faire un don — Une école et des rêves";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function Image() {
  return renderOgImage({
    kicker: "Chaque don compte",
    title: "Faire un don",
    lead: "Don en ligne sur HelloAsso, reçu fiscal automatique et 66 % de réduction d'impôt.",
    photo: "/images/terrain-lao.jpg",
  });
}
