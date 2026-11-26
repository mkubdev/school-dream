import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { SITE } from "@/lib/site";

/**
 * Gabarit des images de partage (Open Graph / Twitter) : texte à gauche sur
 * papier crème, photo à droite, bandeau vert-or-rouge en pied.
 * Chaque `opengraph-image.tsx` appelle `renderOgImage` avec son contenu.
 */

export const OG_SIZE = { width: 1200, height: 630 };
export const OG_CONTENT_TYPE = "image/png";

const C = {
  green: "#0a6b3d",
  red: "#c0392b",
  gold: "#e0a72e",
  ink: "#1c2420",
  inkSoft: "#4b5a52",
  paper: "#fbf9f3",
  paperAlt: "#f2ede0",
  line: "#e4ddc9",
};

const PHOTO_WIDTH = 470;
const BAND_HEIGHT = 10;

// Chemins écrits en dur (pas de `join` dynamique) : le traçage des fichiers
// du build n'embarque que ces dossiers, pas tout le projet.
const fontsDir = join(process.cwd(), "src", "lib", "og", "fonts");
const imagesDir = join(process.cwd(), "public", "images");

const assets = Promise.all([
  readFile(join(fontsDir, "Poppins-Medium.ttf")),
  readFile(join(fontsDir, "Poppins-SemiBold.ttf")),
  readFile(join(fontsDir, "SourceSerif4-Regular.ttf")),
  readFile(join(imagesDir, "logo.jpg")),
]);

const toDataUri = (buf: Buffer, type = "image/jpeg") =>
  `data:${type};base64,${buf.toString("base64")}`;

const domain = new URL(SITE.url).host.replace(/^www\./, "");

export type OgContent = {
  kicker: string;
  /** Titre ; la partie `highlight` (si présente dans le titre) passe en vert. */
  title: string;
  highlight?: string;
  lead: string;
  /** Fichier de `public/images/`, ex. `collectif.jpg`. */
  photo: string;
  /** `object-position` de la photo (cadrage). */
  photoPosition?: string;
  titleSize?: number;
};

export async function renderOgImage({
  kicker,
  title,
  highlight,
  lead,
  photo,
  photoPosition = "center",
  titleSize = 68,
}: OgContent) {
  const [poppins500, poppins600, serif400, logo] = await assets;
  const photoData = await readFile(join(imagesDir, photo));

  // Satori ne fait pas de texte « inline » mixte : un span par mot, en
  // flex-wrap ; le passage surligné reste d'un seul tenant.
  const split = (text: string, hl: boolean) =>
    text
      .split(/\s+/)
      .filter(Boolean)
      .map((t) => ({ text: t, highlight: hl }));
  const at = highlight ? title.indexOf(highlight) : -1;
  const words =
    highlight && at >= 0
      ? [
          ...split(title.slice(0, at), false),
          { text: highlight, highlight: true },
          ...split(title.slice(at + highlight.length), false),
        ]
      : split(title, false);

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        position: "relative",
        backgroundColor: C.paper,
        backgroundImage: `radial-gradient(circle at 8% 6%, rgba(224,167,46,0.22), rgba(224,167,46,0) 42%), linear-gradient(180deg, ${C.paperAlt}, ${C.paper} 70%)`,
        color: C.ink,
      }}
    >
      {/* Colonne texte */}
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          padding: `52px 60px ${52 + BAND_HEIGHT}px 64px`,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              width: 76,
              height: 76,
              borderRadius: 999,
              backgroundColor: "#fff",
              border: `2px solid ${C.line}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              overflow: "hidden",
            }}
          >
            {/* biome-ignore lint/performance/noImgElement: rendu Satori */}
            <img src={toDataUri(logo)} width={62} height={69} alt="" />
          </div>
          <div
            style={{
              fontFamily: "Poppins",
              fontWeight: 600,
              fontSize: 26,
              letterSpacing: "-0.01em",
            }}
          >
            {SITE.name}
          </div>
        </div>

        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              marginBottom: 20,
              fontFamily: "Poppins",
              fontWeight: 500,
              fontSize: 20,
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              color: C.green,
            }}
          >
            <div
              style={{
                width: 12,
                height: 12,
                borderRadius: 999,
                backgroundColor: C.gold,
              }}
            />
            {kicker}
          </div>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              columnGap: Math.round(titleSize * 0.26),
              fontFamily: "Poppins",
              fontWeight: 600,
              fontSize: titleSize,
              lineHeight: 1.1,
              letterSpacing: "-0.015em",
              marginBottom: 22,
            }}
          >
            {words.map((w, i) => (
              <span
                key={i}
                style={{
                  color: w.highlight ? C.green : C.ink,
                  whiteSpace: "nowrap",
                }}
              >
                {w.text}
              </span>
            ))}
          </div>
          <div
            style={{
              fontFamily: "Source Serif",
              fontSize: 26,
              lineHeight: 1.45,
              color: C.inkSoft,
            }}
          >
            {lead}
          </div>
        </div>

        <div
          style={{
            fontFamily: "Poppins",
            fontWeight: 500,
            fontSize: 20,
            color: C.inkSoft,
          }}
        >
          {domain}
        </div>
      </div>

      {/* Photo */}
      {/* biome-ignore lint/performance/noImgElement: rendu Satori */}
      <img
        src={toDataUri(photoData)}
        width={PHOTO_WIDTH}
        height={OG_SIZE.height}
        alt=""
        style={{ objectFit: "cover", objectPosition: photoPosition }}
      />

      {/* Bandeau aux couleurs du Burkina */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: 0,
          height: BAND_HEIGHT,
          display: "flex",
        }}
      >
        <div style={{ flex: 5, backgroundColor: C.green }} />
        <div style={{ flex: 1, backgroundColor: C.gold }} />
        <div style={{ flex: 5, backgroundColor: C.red }} />
      </div>
    </div>,
    {
      ...OG_SIZE,
      fonts: [
        { name: "Poppins", data: poppins500, weight: 500, style: "normal" },
        { name: "Poppins", data: poppins600, weight: 600, style: "normal" },
        { name: "Source Serif", data: serif400, weight: 400, style: "normal" },
      ],
    },
  );
}
