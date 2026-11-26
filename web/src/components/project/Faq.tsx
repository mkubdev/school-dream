import { Plus } from "lucide-react";
import type { ReactNode } from "react";

const ITEMS: { q: string; a: ReactNode }[] = [
  {
    q: "Toutes les parties prenantes locales sont-elles informées et favorables au projet ?",
    a: (
      <p>
        Oui. Lors de l'étude de terrain, plusieurs parties prenantes ont été
        rencontrées : les autorités coutumières, le Comité Villageois de
        Développement (CVD), ainsi que les enseignants et élèves du village
        voisin de Sougué et de Lao. Tous les acteurs se sont montrés unanimement
        favorables à la construction de cette école.
      </p>
    ),
  },
  {
    q: "S'agira-t-il d'une école privée ou publique ?",
    a: (
      <p>
        Il s'agira d'une école privée à but social, gérée par l'association à
        but non lucratif. Ce modèle garantit une autonomie dans la gestion
        (liberté pédagogique, choix des enseignants), mais implique que le
        financement du fonctionnement repose sur des ressources propres ou des
        partenaires (parrainages, dons, subventions...).
      </p>
    ),
  },
  {
    q: "Des frais de scolarité sont-ils prévus pour les élèves ?",
    a: (
      <>
        <p>
          Oui, mais ils seront symboliques et modulés selon les revenus des
          familles, afin d'impliquer les parents tout en maintenant un accès
          équitable pour tous :
        </p>
        <ul>
          <li>
            Gratuité totale pour les enfants les plus vulnérables (orphelins,
            familles sans revenus).
          </li>
          <li>
            Participation modeste (2 000 à 5 000 F CFA/mois, soit 3 à 7€/mois)
            pour les autres familles.
          </li>
        </ul>
      </>
    ),
  },
  {
    q: "Qui supervisera les travaux et s'assurera de leur bon déroulement ?",
    a: (
      <p>
        Un comité local de suivi est mis en place, composé de membres de
        l'association, du chef des VDP (Assami), de membres du CVD et de
        techniciens de l'entreprise en charge des travaux. Un maître d'œuvre
        qualifié assure le suivi technique et produit des rapports réguliers ;
        des outils de gestion (planning, tableaux de bord, photos, devis
        comparatifs) garantissent la transparence.
      </p>
    ),
  },
  {
    q: "Juste pourra-t-il assurer le rôle de directeur / professeur ?",
    a: (
      <p>
        Oui. Dès le lancement des travaux, Juste prévoit de prendre un congé,
        puis une disponibilité de deux ans pour se consacrer entièrement au
        projet. Son emploi du temps télévisuel s'est déjà allégé en ce sens. Les
        membres actifs de l'association l'épauleront avec une fiche de poste
        définie et une répartition claire des responsabilités.
      </p>
    ),
  },
  {
    q: "En cas de décès ou d'incapacité grave de Juste, que deviendra l'établissement ?",
    a: (
      <>
        <p>
          L'école n'appartient pas personnellement à Juste : le projet est porté
          par une association, ce qui garantit sa pérennité au-delà d'une seule
          personne.
        </p>
        <ul>
          <li>Le terrain sera immatriculé au nom de l'association.</li>
          <li>
            Les statuts encadrent la gouvernance en cas d'absence ou de décès
            d'un membre fondateur.
          </li>
          <li>
            Une assurance responsabilité et une clause de continuité seront
            mises en place pour rassurer partenaires et donateurs.
          </li>
        </ul>
      </>
    ),
  },
];

/** FAQ en `<details>` natifs : accessibles au clavier sans JS. */
export function Faq() {
  return (
    <div>
      {ITEMS.map((item, i) => (
        <details
          key={item.q}
          open={i === 0}
          className="group border-b border-line"
        >
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-1 py-5.5 font-heading text-[0.98rem] font-semibold [&::-webkit-details-marker]:hidden">
            {item.q}
            <span
              aria-hidden="true"
              className="flex size-6.5 flex-none items-center justify-center rounded-full border-[1.5px] border-line text-green-ink transition-transform group-open:rotate-45"
            >
              <Plus className="size-3.5" />
            </span>
          </summary>
          <div className="pr-10 pb-6 text-ink-soft [&_ul]:mt-3 [&_ul]:list-disc [&_ul]:space-y-1 [&_ul]:pl-5">
            {item.a}
          </div>
        </details>
      ))}
    </div>
  );
}
