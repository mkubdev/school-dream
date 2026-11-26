import type { Metadata } from "next";
import { SITE } from "@/lib/site";

/**
 * Métadonnées d'une page : titre, description, canonical, Open Graph.
 * Chaque `page.tsx` exporte `metadata` / `generateMetadata` construit ici.
 */
export function buildPageMeta({
  path,
  title,
  description,
  image = "/images/collectif.jpg",
}: {
  path: string;
  title?: string;
  description: string;
  image?: string;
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
      images: [{ url: image }],
    },
    twitter: { card: "summary_large_image", title: fullTitle, description },
  };
}
