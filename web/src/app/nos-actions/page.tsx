import Link from "next/link";
import { PhotoGrid } from "@/components/news/PhotoGrid";
import { Timeline, TimelineItem } from "@/components/news/Timeline";
import { PageBanner } from "@/components/shared/PageBanner";
import { Pill, type PillTone } from "@/components/shared/Pill";
import { Section } from "@/components/shared/Section";
import { getActions } from "@/lib/content";
import type { ActionCategory } from "@/lib/sanity-queries";
import { buildPageMeta } from "@/lib/seo";
import { formatMonth } from "@/lib/utils";

export const metadata = buildPageMeta({
  path: "/nos-actions",
  title: "Nos actions",
  description:
    "Loto solidaire, soirée théâtre, interventions dans les écoles : les événements organisés en France pour financer le collège de Lao.",
});

const CATEGORY: Record<ActionCategory, { label: string; tone: PillTone }> = {
  collecte: { label: "Collecte de fonds", tone: "done" },
  sensibilisation: { label: "Sensibilisation", tone: "progress" },
  rencontre: { label: "Rencontre", tone: "next" },
};

export default async function NosActionsPage() {
  const actions = await getActions();

  return (
    <>
      <PageBanner
        kicker="Vie associative en France"
        title="Nos actions"
        lead="Au-delà des dons, l'association se mobilise en France pour sensibiliser, fédérer et collecter des fonds. Retrouvez le fil de nos temps forts, organisés par nos membres et nos bénévoles."
      />
      <Section spacing="tight">
        <Timeline>
          {actions.map((a) => {
            const cat = CATEGORY[a.category] ?? CATEGORY.collecte;
            return (
              <TimelineItem
                key={a._id}
                date={formatMonth(a.date)}
                tag={<Pill tone={cat.tone}>{cat.label}</Pill>}
                title={
                  <>
                    {a.emoji && <span aria-hidden="true">{a.emoji} </span>}
                    {a.title}
                  </>
                }
              >
                <p className="mb-2.5 whitespace-pre-line text-ink-soft">
                  {a.body}
                </p>
                {a.impact && (
                  <p className="mb-4 font-heading text-[0.76rem] font-bold uppercase tracking-[0.03em] text-green-ink">
                    {a.impact}
                  </p>
                )}
                <PhotoGrid photos={a.photos} />
              </TimelineItem>
            );
          })}
        </Timeline>

        <p className="mx-auto mt-12 max-w-[60ch] text-center text-[0.9rem] text-ink-soft">
          Vous souhaitez co-organiser un évènement ou nous accueillir dans votre
          établissement scolaire pour faire connaitre le projet ?{" "}
          <Link href="/contact" className="font-semibold text-green-ink">
            Contactez-nous
          </Link>
          , nous serons ravis d'échanger avec vous.
        </p>
      </Section>
    </>
  );
}
