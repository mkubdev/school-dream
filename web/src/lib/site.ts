/** Données fixes de l'association, partagées par le header, le footer et les pages. */
export const SITE = {
  name: "Une école et des rêves",
  url: (
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.uneecoleetdesreves.org"
  ).replace(/\/$/, ""),
  description:
    "Association loi 1901 qui construit et fait grandir un collège dans le village de Lao, à 30 km de Ouagadougou au Burkina Faso.",
  helloAsso:
    "https://www.helloasso.com/associations/une-ecole-et-des-reves/formulaires/2",
  email: "uneecoleetdesreves@gmail.com",
  phone: "06 19 62 65 62",
  phoneHref: "tel:+33619626562",
  seat: "Chatillon d'Azergues (Rhône, France)",
  project: "Village de Lao, Komki-Ipala, Burkina Faso",
  /** À renseigner : URL de la page Facebook (le lien est masqué tant qu'elle est vide). */
  facebook: "",
  instagram: "https://www.instagram.com/une_ecole_et_des_reves/",
} as const;
