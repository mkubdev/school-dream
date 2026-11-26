import { Hero } from "@/components/home/Hero";
import { Partners } from "@/components/home/Partners";
import { Stats } from "@/components/home/Stats";
import { Teasers } from "@/components/home/Teasers";
import { SupportSection } from "@/components/shared/SupportSection";
import { getPartenaires } from "@/lib/content";
import { buildPageMeta } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const metadata = buildPageMeta({
  path: "/",
  description: SITE.description,
});

export default async function HomePage() {
  const partners = await getPartenaires();

  return (
    <>
      <Hero />
      <Stats />
      <Teasers />
      <SupportSection />
      <Partners partners={partners} />
    </>
  );
}
