import { createClient } from "next-sanity";

export const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID ?? "kc38tbiy",
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET ?? "production",
  apiVersion: "2026-11-25",
  useCdn: process.env.NODE_ENV === "production",
});

/**
 * Lecture Sanity côté serveur, mise en cache (ISR) et étiquetée par type de
 * document : le webhook `/api/revalidate` invalide l'étiquette du type modifié,
 * la revalidation horaire reste un filet de sécurité.
 */
export async function sanityFetch<T>({
  query,
  params = {},
  tags,
}: {
  query: string;
  params?: Record<string, unknown>;
  tags: string[];
}): Promise<T> {
  return client.fetch<T>(query, params, {
    next: { revalidate: 3600, tags },
  });
}
