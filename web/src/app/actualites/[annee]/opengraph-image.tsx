import { OG_CONTENT_TYPE, OG_SIZE, renderOgImage } from "@/lib/og/og-image";

export const alt = "Actualités du chantier — Une école et des rêves";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default async function Image({
  params,
}: {
  params: Promise<{ annee: string }>;
}) {
  const { annee } = await params;
  const year = /^\d{4}$/.test(annee) ? annee : undefined;
  return renderOgImage({
    kicker: "Journal du chantier",
    title: year ? `Actualités ${year}` : "Actualités",
    highlight: year,
    lead: "Les étapes des travaux du collège de Lao, mois après mois, en photos.",
    photo: "/images/teaser-actualites.jpg",
  });
}
