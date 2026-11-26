import { sanityFetch } from "@/sanity/client";
import {
  ACTIONS_QUERY,
  ACTUALITE_YEARS_QUERY,
  ACTUALITES_BY_YEAR_QUERY,
  type Action,
  type Actualite,
  type Partenaire,
  PARTENAIRES_QUERY,
} from "@/lib/sanity-queries";

/**
 * Années proposées dans « Actualités » : celles qui ont du contenu, plus
 * l'année qui suit la plus récente (page « à venir »), comme la maquette
 * (Actu 2026 / Actu 2027).
 */
export async function getActualiteYears(): Promise<string[]> {
  const dates = await sanityFetch<string[]>({
    query: ACTUALITE_YEARS_QUERY,
    tags: ["actualite"],
  }).catch(() => []);
  const years = [...new Set(dates.map((d) => d.slice(0, 4)))].sort();
  const last = Number(years.at(-1) ?? new Date().getFullYear());
  years.push(String(last + 1));
  return [...new Set(years)];
}

export function getActualitesByYear(year: string) {
  return sanityFetch<Actualite[]>({
    query: ACTUALITES_BY_YEAR_QUERY,
    params: { start: `${year}-01-01`, end: `${Number(year) + 1}-01-01` },
    tags: ["actualite"],
  });
}

export function getActions() {
  return sanityFetch<Action[]>({ query: ACTIONS_QUERY, tags: ["action"] });
}

export function getPartenaires() {
  return sanityFetch<Partenaire[]>({
    query: PARTENAIRES_QUERY,
    tags: ["partenaire"],
  });
}
