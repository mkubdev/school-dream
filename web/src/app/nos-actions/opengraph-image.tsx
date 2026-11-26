import { OG_CONTENT_TYPE, OG_SIZE, renderOgImage } from "@/lib/og/og-image";

export const alt = "Nos actions — Une école et des rêves";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function Image() {
  return renderOgImage({
    kicker: "Vie associative en France",
    title: "Nos actions",
    lead: "Loto solidaire, soirée théâtre, interventions en école : nos temps forts en France.",
    photo: "/images/teaser-actions.jpg",
  });
}
