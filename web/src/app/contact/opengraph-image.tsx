import { OG_CONTENT_TYPE, OG_SIZE, renderOgImage } from "@/lib/og/og-image";

export const alt = "Contact — Une école et des rêves";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function Image() {
  return renderOgImage({
    kicker: "Restons en contact",
    title: "Contact",
    lead: "Partenariat, don, événement ou intervention en école : écrivez-nous.",
    photo: "/images/rencontres-1.jpg",
  });
}
