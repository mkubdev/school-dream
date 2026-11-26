import Image from "next/image";
import { Budget } from "@/components/project/Budget";
import { Checklist } from "@/components/project/Checklist";
import { Faq } from "@/components/project/Faq";
import { MediaSplit } from "@/components/project/MediaSplit";
import { PageBanner } from "@/components/shared/PageBanner";
import { Pill } from "@/components/shared/Pill";
import { Section } from "@/components/shared/Section";
import { SectionHead } from "@/components/shared/SectionHead";
import { SupportSection } from "@/components/shared/SupportSection";
import { buildPageMeta } from "@/lib/seo";

export const metadata = buildPageMeta({
  path: "/projet-initial",
  title: "Projet initial",
  description:
    "Contexte, terrain, équipe et budget du projet de collège à Lao, à 30 km de Ouagadougou (Burkina Faso).",
  image: "/images/salle-de-classe.jpg",
});

const FIGURES = [
  {
    value: "50–60%",
    title: "Taux de scolarisation en primaire",
    text: "Dans les zones rurales, le taux brut de scolarisation dans les écoles primaires est souvent en dessous de ce seuil.",
  },
  {
    value: "34%",
    title: "Taux d'alphabétisation (15 ans et +)",
    text: "En 2022, selon la Banque mondiale — avec un écart de scolarisation encore plus marqué pour les filles en zone rurale.",
  },
  {
    value: "+30%",
    title: "Enfants sans collège accessible",
    text: "À Lao, plus de 30% des enfants ne poursuivent pas au-delà du primaire, faute d'établissement secondaire à proximité.",
  },
];

const WHY = [
  {
    icon: "🛡️",
    title: "Un rempart contre l'endoctrinement",
    text: "Un accès à l'éducation éloigne les enfants non scolarisés des recruteurs extrémistes qui profitent de leur vulnérabilité.",
  },
  {
    icon: "🤝",
    title: "Une communauté plus résiliente",
    text: "Une population instruite est mieux équipée pour participer à la vie civique, rechercher des solutions pacifiques et promouvoir le respect mutuel.",
  },
  {
    icon: "📈",
    title: "Un moteur de développement local",
    text: "Une éducation de qualité forme une main-d'œuvre qualifiée, encourage l'entrepreneuriat et peut briser le cycle de la pauvreté.",
  },
];

const STEPS = [
  {
    title: "Accès à l'eau",
    text: "Réalisation d'un forage et installation d'un château d'eau de 5000 L pour desservir l'ensemble du site.",
  },
  {
    title: "Bâtiments",
    text: "Construction de 2 salles de classe (6ᵉ et 5ᵉ), d'un bureau administratif, de latrines et d'une cantine.",
  },
  {
    title: "Mobilier & ouverture",
    text: "Équipement (armoires, bureaux, tables-bancs pour 100 élèves) puis ouverture pour la rentrée 2026.",
  },
];

const GALLERY = [
  {
    src: "/images/rencontres-1.jpg",
    alt: "Rencontre avec les enfants de l'école Wassongdo",
    caption: "École Wassongdo, 2017–2019",
  },
  {
    src: "/images/rencontres-2.jpg",
    alt: "Échange avec les enfants du village",
    caption: "Premiers échanges sur place",
  },
  {
    src: "/images/rencontres-3.jpg",
    alt: "Moment de partage avec les enfants",
    caption: "Des liens qui durent",
  },
  {
    src: "/images/rencontres-4.jpg",
    alt: "Distribution auprès des enfants",
    caption: "L'engagement au quotidien",
  },
];

const card = "rounded-card border border-line bg-card";

export default function ProjetInitialPage() {
  return (
    <>
      <PageBanner
        kicker="Le dossier du projet"
        title="Projet initial"
        lead="Le contexte, le terrain, l'équipe et le budget du projet tel qu'il a été pensé et présenté depuis la création de l'association."
      />

      <Section spacing="tight">
        <MediaSplit
          image="/images/salle-de-classe.jpg"
          alt="Salle de classe surchargée dans un village voisin"
          kicker="Notre projet"
          title="Offrir un collège aux enfants du village de Lao"
        >
          <p>
            L'objectif de l'association est de construire un collège dans un
            village défavorisé du Burkina Faso afin d'offrir une éducation de
            qualité aux enfants. Avec un soutien financier, nous pouvons leur
            fournir un environnement éducatif sûr et les aider à réaliser leur
            potentiel, tout en renforçant la résilience de toute la communauté.
          </p>
          <Checklist
            items={[
              "Le premier collège existant se situe à plus de 15 km, sans aucun transport scolaire.",
              "Plus de 30% des enfants ne poursuivent pas leur scolarité au-delà du primaire faute d'établissement accessible.",
              "Le terrain (2 hectares) est déjà acquis et pensé pour accueillir à terme 6 à 8 salles de classe.",
            ]}
          />
        </MediaSplit>
      </Section>

      <Section tone="alt">
        <SectionHead
          kicker="Pourquoi c'est urgent"
          title="Le contexte de l'éducation au Burkina Faso"
          lead="Le Burkina Faso, l'un des 15 pays les plus pauvres au monde, fait face à des défis importants en matière d'éducation, notamment dans les zones rurales."
        />
        <div className="grid gap-6 md:grid-cols-3">
          {FIGURES.map((f) => (
            <div key={f.title} className={`${card} px-6.5 py-7`}>
              <p className="font-heading text-[2.1rem] font-bold text-green-ink">
                {f.value}
              </p>
              <h3 className="mt-1.5 mb-2 text-base font-semibold">{f.title}</h3>
              <p className="text-[0.92rem] text-ink-soft">{f.text}</p>
            </div>
          ))}
        </div>
        <div className="mt-8.5 grid gap-6.5 md:grid-cols-3">
          {WHY.map((w) => (
            <div key={w.title} className={`${card} p-6.5`}>
              <span aria-hidden="true" className="mb-3 block text-[1.6rem]">
                {w.icon}
              </span>
              <h3 className="mb-2 text-[1.02rem] font-semibold">{w.title}</h3>
              <p className="text-[0.92rem] text-ink-soft">{w.text}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <MediaSplit
          reverse
          image="/images/terrain-lao.jpg"
          alt="Le terrain de 2 hectares acquis à Lao, avant construction"
          kicker="Localisation"
          title="Le village de Lao, à 30 km de Ouagadougou"
        >
          <p>
            Lao se situe dans le département de Komki-Ipala, province du
            Kadiogo, région du Centre. Le village fait face à un grave manque
            d'infrastructures éducatives : le premier collège se trouve à plus
            de 15&nbsp;km, sans transport scolaire, ce qui contraint les enfants
            à marcher ou pédaler sur de longues distances pour continuer leurs
            études.
          </p>
          <p>
            Un terrain de 2&nbsp;hectares (20 000&nbsp;m²) a été acquis pour
            accueillir le futur collège, avec des documents cadastraux officiels
            déjà établis auprès des services fonciers.
          </p>
          <Checklist
            items={[
              "Toutes les parties prenantes locales — autorités coutumières, Comité Villageois de Développement, enseignants — sont favorables au projet.",
              "Le terrain est suffisamment grand pour accueillir à terme 6 à 8 salles de classe.",
            ]}
          />
        </MediaSplit>
      </Section>

      <Section tone="alt">
        <SectionHead
          kicker="Feuille de route"
          title="Les étapes de la première phase"
          lead="Objectif : ouvrir le collège dès que possible avec les infrastructures indispensables pour accueillir les premiers élèves."
        />
        <ol className="grid gap-5.5 md:grid-cols-3">
          {STEPS.map((s, i) => (
            <li
              key={s.title}
              className="rounded-2xl border border-line bg-card p-6.5"
            >
              <span
                aria-hidden="true"
                className="mb-4 flex size-8.5 items-center justify-center rounded-full bg-green font-heading text-[0.9rem] font-bold text-white"
              >
                {i + 1}
              </span>
              <h3 className="mb-2 text-[1.02rem] font-semibold">{s.title}</h3>
              <p className="text-[0.9rem] text-ink-soft">{s.text}</p>
              <Pill className="mt-3">✓ Réalisé</Pill>
            </li>
          ))}
        </ol>
        <div className="mt-14">
          <Budget />
        </div>
      </Section>

      <Section>
        <SectionHead
          align="start"
          kicker="Porteurs du projet"
          title="Une équipe unie au-delà des frontières"
        />
        <div className="grid items-center gap-10 rounded-[20px] border border-line bg-card p-9 shadow-soft md:grid-cols-[280px_1fr]">
          <div className="relative aspect-square overflow-hidden rounded-2xl">
            <Image
              src="/images/juste-sanon.jpg"
              alt="Portrait de Juste Sanon"
              fill
              sizes="280px"
              className="object-cover"
            />
          </div>
          <div className="text-ink-soft [&>p+p]:mt-4">
            <h3 className="mb-1.5 text-[1.35rem] font-semibold text-ink">
              Juste Sanon
            </h3>
            <p className="mb-3.5 font-heading text-[0.9rem] font-semibold text-green-ink">
              Membre actif au Burkina Faso — porteur local du projet
            </p>
            <p>
              Né le 16 décembre 1983 à Bobo-Dioulasso, Juste Sanon est
              journaliste de formation, qualifié pour enseigner le français aux
              lycées et collèges. Défenseur passionné des causes humanitaires,
              il est profondément convaincu que l'éducation est la clé pour
              sortir les enfants de l'ignorance et de la pauvreté.
            </p>
            <p>
              Entre 2017 et 2019, il rencontre plusieurs amis français aux côtés
              desquels il enseigne bénévolement à l'école Wassongdo. C'est de ce
              lien, noué sur le terrain, qu'est né le projet d'Une école et des
              rêves. Aujourd'hui animateur à la télévision nationale (RTB), il
              prévoit une disponibilité de deux ans pour se consacrer
              entièrement à l'ouverture du collège.
            </p>
          </div>
        </div>

        <figure className="mx-auto mt-10 max-w-205 text-center">
          <div className="relative aspect-3/2 overflow-hidden rounded-card shadow-soft">
            <Image
              src="/images/collectif.jpg"
              alt="Le collectif Une école et des rêves devant sa banderole Projet Humanitaire"
              fill
              sizes="(max-width: 860px) 100vw, 820px"
              className="object-cover"
            />
          </div>
          <figcaption className="mt-4">
            <b className="block font-heading">
              Le collectif Une école et des rêves
            </b>
            <span className="text-[0.88rem] text-ink-soft">
              Des membres unis entre la France et le Burkina Faso
            </span>
          </figcaption>
        </figure>

        <SectionHead
          align="start"
          className="mt-12"
          kicker="Notre histoire"
          title="Des rencontres qui marquent à vie"
          lead="Entre 2017 et 2019, plusieurs des fondateurs voyagent au Burkina Faso avec l'association Faso Feu et rencontrent Juste Sanon. De ces voyages naît un lien fort — et la conviction partagée que l'accès à l'éducation reste un défi majeur pour les enfants du pays."
        />
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {GALLERY.map((g) => (
            <figure
              key={g.src}
              className="relative aspect-3/4 overflow-hidden rounded-card shadow-soft"
            >
              <Image
                src={g.src}
                alt={g.alt}
                fill
                sizes="(max-width: 768px) 50vw, 270px"
                className="object-cover"
              />
              <figcaption className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/72 to-transparent px-3 pt-3.5 pb-2.5 font-heading text-[0.76rem] text-white">
                {g.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      </Section>

      <SupportSection />

      <Section id="faq" containerClassName="max-w-205">
        <SectionHead
          kicker="Questions fréquentes"
          title="Foire aux questions"
          lead="Réponses fournies directement par Juste Sanon, porteur local du projet."
        />
        <Faq />
      </Section>
    </>
  );
}
