import { redirect } from "next/navigation";
import { getActualiteYears } from "@/lib/content";

/** `/actualites` ouvre la dernière année qui a du contenu (l'avant-dernière de la liste, la dernière étant « à venir »). */
export default async function ActualitesIndex() {
  const years = await getActualiteYears();
  redirect(`/actualites/${years.at(-2) ?? years[0]}`);
}
