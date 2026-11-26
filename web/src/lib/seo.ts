import type { Metadata } from "next";
import { SITE } from "@/lib/site";

/**
 * Métadonnées d'une page : titre, description, canonical, Open Graph.
 * Chaque `page.tsx` exporte `metadata` / `generateMetadata` construit ici.
 * L'image de partage vient du fichier `opengraph-image.tsx` du segment.
 */
export function buildPageMeta({
  path,
  title,
  description,
}: {
  path: string;
  title?: string;
  description: string;
}): Metadata {
  const fullTitle = title ? `${title} | ${SITE.name}` : SITE.name;
  return {
    title: fullTitle,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "fr_FR",
      siteName: SITE.name,
      url: path,
      title: fullTitle,
      description,
    },
    twitter: { card: "summary_large_image", title: fullTitle, description },
  };
}
