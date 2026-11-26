/** Image Sanity telle que projetée par les requêtes (asset non déréférencé). */
export type SanityImage = {
  asset?: { _ref: string; _type: "reference" };
  hotspot?: { x: number; y: number; height: number; width: number };
  crop?: { top: number; bottom: number; left: number; right: number };
};

/* ── Types ─────────────────────────────────────────────────────────────── */

export type PhotoFormat = "paysage" | "portrait" | "panoramique";

export type Photo = SanityImage & {
  _key: string;
  alt: string;
  format?: PhotoFormat;
  /** Dimensions de l'original, pour `next/image`. */
  dimensions?: { width: number; height: number };
  lqip?: string;
};

export type Actualite = {
  _id: string;
  title: string;
  date: string;
  periodLabel?: string;
  tag?: string;
  upcoming?: boolean;
  body: string;
  photos?: Photo[];
};

export type ActionCategory = "collecte" | "sensibilisation" | "rencontre";

export type Action = {
  _id: string;
  title: string;
  emoji?: string;
  date: string;
  category: ActionCategory;
  impact?: string;
  body: string;
  photos?: Photo[];
};

export type Partenaire = {
  _id: string;
  name: string;
  activity?: string;
  url?: string;
  logo: SanityImage & {
    dimensions?: { width: number; height: number };
  };
};

/* ── Fragments ─────────────────────────────────────────────────────────── */

const PHOTOS = `photos[]{
  _key,
  alt,
  format,
  asset,
  hotspot,
  crop,
  "dimensions": asset->metadata.dimensions{width, height},
  "lqip": asset->metadata.lqip
}`;

/* ── Actualités ────────────────────────────────────────────────────────── */

/** Dates de toutes les actualités (les années en sont tirées côté serveur). */
export const ACTUALITE_YEARS_QUERY = `*[_type == "actualite" && defined(date)].date`;

/** Actualités d'une année, dans l'ordre chronologique (frise). */
export const ACTUALITES_BY_YEAR_QUERY = `*[
  _type == "actualite"
  && date >= $start && date < $end
] | order(date asc){
  _id, title, date, periodLabel, tag, upcoming, body,
  ${PHOTOS}
}`;

/* ── Actions ───────────────────────────────────────────────────────────── */

export const ACTIONS_QUERY = `*[_type == "action"] | order(date asc){
  _id, title, emoji, date, category, impact, body,
  ${PHOTOS}
}`;

/* ── Partenaires ───────────────────────────────────────────────────────── */

export const PARTENAIRES_QUERY = `*[_type == "partenaire" && defined(logo.asset)] | order(order asc, name asc){
  _id, name, activity, url,
  logo{
    asset, hotspot, crop,
    "dimensions": asset->metadata.dimensions{width, height}
  }
}`;
