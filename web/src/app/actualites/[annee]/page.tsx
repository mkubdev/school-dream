import { notFound } from "next/navigation";
import { PhotoGrid } from "@/components/news/PhotoGrid";
import { Timeline, TimelineItem } from "@/components/news/Timeline";
import { YearPills } from "@/components/news/YearPills";
import { PageBanner } from "@/components/shared/PageBanner";
import { Pill } from "@/components/shared/Pill";
import { Section } from "@/components/shared/Section";
import { getActualitesByYear, getActualiteYears } from "@/lib/content";
import { buildPageMeta } from "@/lib/seo";
import { formatMonth } from "@/lib/utils";

type Props = { params: Promise<{ annee: string }> };

export async function generateStaticParams() {
  const years = await getActualiteYears();
  return years.map((annee) => ({ annee }));
}

export async function generateMetadata({ params }: Props) {
  const { annee } = await params;
  return buildPageMeta({
    path: `/actualites/${annee}`,
    title: `Actualités ${annee}`,
    description: `Le journal du chantier du collège de Lao (Burkina Faso) en ${annee} : étapes des travaux, photos et vie du collège.`,
  });
}

export default async function ActualitesPage({ params }: Props) {
  const { annee } = await params;
  if (!/^\d{4}$/.test(annee)) notFound();

  const [years, items] = await Promise.all([
    getActualiteYears(),
    getActualitesByYear(annee),
  ]);
  if (!years.includes(annee) && !items.length) notFound();

  return (
    <>
      <PageBanner
        kicker="Journal du chantier"
        title="Actualités"
        lead="Le fil chronologique des travaux à Lao, depuis le premier coup de pioche en janvier 2026 jusqu'à l'ouverture du collège."
      />
      <Section spacing="tight">
        <YearPills years={years} current={annee} />

        {items.length ? (
          <Timeline>
            {items.map((a) => (
              <TimelineItem
                key={a._id}
                date={a.periodLabel || formatMonth(a.date)}
                tag={a.tag && <Pill>{a.tag}</Pill>}
                title={a.title}
                upcoming={a.upcoming}
              >
                <p className="mb-4.5 whitespace-pre-line text-ink-soft">
                  {a.body}
                </p>
                <PhotoGrid photos={a.photos} />
              </TimelineItem>
            ))}
          </Timeline>
        ) : (
          <div className="rounded-2xl border border-dashed border-line bg-card px-8 py-12 text-center text-ink-soft">
            <span aria-hidden="true" className="mb-3.5 block text-[2rem]">
              🗓️
            </span>
            <p className="font-heading font-semibold text-ink">
              Les actualités {annee} arriveront ici
            </p>
            <p className="mt-2">
              Objectif {annee} : l'ouverture d'une 3<sup>e</sup> classe, la vie
              du collège, de nouveaux projets... rendez-vous en {annee} pour la
              suite de l'aventure.
            </p>
          </div>
        )}
      </Section>
    </>
  );
}
