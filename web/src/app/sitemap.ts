import type { MetadataRoute } from "next";
import { getActualiteYears } from "@/lib/content";
import { SITE } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const years = await getActualiteYears();
  const paths = [
    "/",
    "/projet-initial",
    "/nos-actions",
    "/contact",
    "/faire-un-don",
    ...years.map((y) => `/actualites/${y}`),
  ];
  return paths.map((p) => ({ url: `${SITE.url}${p === "/" ? "" : p}` }));
}
