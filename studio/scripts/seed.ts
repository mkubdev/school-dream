/**
 * Contenu initial (repris de la maquette) : actualités 2026, actions en France
 * et partenaires, avec leurs photos (dossier `media/` à la racine du dépôt et
 * `seed/` pour les logos).
 *
 *   pnpm seed        (= sanity exec scripts/seed.ts --with-user-token)
 *
 * Idempotent : un document dont le titre (ou le nom) existe déjà est ignoré,
 * et les images déjà envoyées sont dédupliquées par Sanity (même hash).
 */
import {createReadStream} from 'node:fs'
import {basename, resolve} from 'node:path'
import {getCliClient} from 'sanity/cli'

// Jeton d'API Editor (sanity.io/manage → API → Tokens) prioritaire sur le jeton
// de la CLI : utile quand le compte connecté n'est pas membre du projet.
const token = process.env.SANITY_API_WRITE_TOKEN
const client = getCliClient({apiVersion: '2026-11-25', ...(token ? {token} : {})})

// Lancé depuis `studio/` (pnpm seed).
const ROOT = process.cwd()
const MEDIA = resolve(ROOT, '../media')
const SEED = resolve(ROOT, 'seed')

type Format = 'paysage' | 'portrait' | 'panoramique'
type PhotoSeed = {file: string; alt: string; format?: Format}

const uploaded = new Map<string, string>()

async function upload(file: string): Promise<string> {
  const cached = uploaded.get(file)
  if (cached) return cached
  const asset = await client.assets.upload('image', createReadStream(file), {
    filename: basename(file),
  })
  uploaded.set(file, asset._id)
  console.log(`  ↑ ${basename(file)}`)
  return asset._id
}

let keySeq = 0
const key = () => `k${Date.now().toString(36)}${(keySeq++).toString(36)}`

async function photos(list: PhotoSeed[]) {
  const out = []
  for (const p of list) {
    out.push({
      _key: key(),
      _type: 'photo',
      asset: {_type: 'reference', _ref: await upload(p.file)},
      alt: p.alt,
      format: p.format ?? 'paysage',
    })
  }
  return out
}

const act = (dir: string, file: string) => resolve(MEDIA, 'Actualités', dir, file)
const nos = (dir: string, file: string) => resolve(MEDIA, 'Nos actions', dir, file)

const ACTUALITES: {
  title: string
  date: string
  periodLabel?: string
  tag: string
  body: string
  photos: PhotoSeed[]
}[] = [
  {
    title: 'Premier grand cap : l’accès à l’eau',
    date: '2026-01-15',
    tag: 'Étape franchie',
    body: 'Une très belle dynamique nous a permis de démarrer les travaux sur place dès le début du mois de janvier, avec la réalisation du forage puis l’installation d’un château d’eau de 5000 litres, alimenté par panneaux solaires. Une étape essentielle avant même de poser la première pierre des salles de classe.',
    photos: [
      {file: act('Actualités - Janvier 2026', 'chateau d_eau 2.jpg'), alt: 'Installation de la structure et des panneaux solaires du château d’eau'},
      {file: act('Actualités - Janvier 2026', 'chateau d_eau 1.jpg'), alt: 'Montage du château d’eau sur le forage'},
      {file: resolve(SEED, 'photos/chateau-eau-acheve.jpg'), alt: 'Le château d’eau achevé, avec l’eau qui coule au robinet'},
      {file: act('Actualités - Janvier 2026', 'eau.jpg'), alt: 'Une enfant du village s’approvisionne en eau, tout sourire'},
    ],
  },
  {
    title: 'Les fondations sortent de terre',
    date: '2026-03-15',
    tag: 'Étape franchie',
    body: 'Fiers de la réalisation du forage et du château d’eau, nous avons enchaîné avec le lancement de la construction des salles de classe : les fondations et les premières assises de parpaings sont posées, avec les fers d’attente déjà en place pour la suite du gros œuvre.',
    photos: [
      {file: act('Actualités - Mars 2026', 'chantier - 04042026.jpeg'), alt: 'Parpaings alignés pour le séchage, avec les fondations des salles de classe en arrière-plan'},
      {file: act('Actualités - Mars 2026', 'chantier - 02042026.jpeg'), alt: 'Vue d’ensemble des fondations en cours de construction'},
    ],
  },
  {
    title: 'Les premiers murs s’élèvent',
    date: '2026-04-15',
    tag: 'Étape franchie',
    body: 'Le gros œuvre progresse : les murs des salles de classe sortent de terre parpaing après parpaing. Les équipes sur place avancent avec sérieux, entre les travaux de maçonnerie et le suivi rigoureux du chantier.',
    photos: [
      {file: act('Actualités - Avril 2026', 'chantier - 01042026.jpeg'), alt: 'Vue large du chantier avec les premiers murs en construction'},
      {file: act('Actualités - Avril 2026', 'chantier - 02072026.jpeg'), alt: 'Les maçons élèvent les murs des salles de classe'},
    ],
  },
  {
    title: 'Le chantier avance à grands pas',
    date: '2026-05-15',
    periodLabel: 'Mai – Juin 2026',
    tag: 'Étape franchie',
    body: 'Les murs continuent de monter, salle après salle. Le ciel s’assombrit parfois à l’approche de la saison des pluies, mais le rythme du chantier ne faiblit pas — porté par une équipe locale mobilisée jusqu’au bout des journées.',
    photos: [
      {file: act('Actualités - Mai-juin 2026', 'chantier mai 4.jpeg'), alt: 'Vue du chantier avec brouette de parpaings'},
      {file: act('Actualités - Mai-juin 2026', 'chantier mai 5.jpeg'), alt: 'Les maçons montent les murs sous un ciel chargé'},
      {file: act('Actualités - Mai-juin 2026', 'chantier mai 8.jpeg'), alt: 'Le bâtiment prend forme en fin de journée'},
      {file: act('Actualités - Mai-juin 2026', 'chantier mai 9.jpeg'), alt: 'Les murs des salles de classe au crépuscule'},
    ],
  },
  {
    title: 'Plus de 39 000 € déjà mobilisés',
    date: '2026-06-20',
    periodLabel: 'Juin 2026',
    tag: 'Point d’étape',
    body: 'Nous sommes très heureux d’avoir déjà mobilisé plus de 39 000 € depuis le lancement du projet : 32 000 € grâce au soutien de généreuses entreprises, et plus de 7 000 € grâce aux événements organisés par nos soins (grand loto solidaire, soirée théâtre). Une dynamique qui nous met sur la bonne voie pour ouvrir le collège à la rentrée.',
    photos: [],
  },
  {
    title: 'Les murs atteignent la hauteur du toit',
    date: '2026-07-15',
    tag: 'Étape franchie',
    body: 'Avec l’arrivée de la saison des pluies et sa végétation reverdie, le chantier franchit une nouvelle étape : les murs de plusieurs bâtiments atteignent désormais la hauteur du toit, avec les fers d’attente prêts pour la charpente.',
    photos: [
      {file: act('Actualités - Juillet 2026', 'chantier - 11072026.jpeg'), alt: 'Mur d’un bâtiment atteignant la hauteur du toit'},
      {file: act('Actualités - Juillet 2026', 'chantier - 18072026.jpeg'), alt: 'Vue d’ensemble de plusieurs bâtiments en cours de construction'},
      {file: act('Actualités - Juillet 2026', 'chantier 1 - 02072026.jpeg'), alt: 'Détail des murs avec fers d’attente pour la charpente'},
      {file: act('Actualités - Juillet 2026', 'chantier 1 - 11072026.jpeg'), alt: 'Un membre de l’équipe locale sur le chantier'},
    ],
  },
  {
    title: 'Les salles de classe sont achevées',
    date: '2026-09-15',
    tag: 'Grande étape !',
    body: 'Toitures posées, volets rouges installés, portes en place : les bâtiments sont désormais achevés ! Une immense fierté pour toute l’équipe et pour le village de Lao, à quelques semaines seulement de l’ouverture du collège.',
    photos: [
      {file: act('Actualités - Septembre 2026', 'chantier - 010926(1).jpeg'), alt: 'Salle de classe achevée, avec toiture et volets rouges'},
      {file: act('Actualités - Septembre 2026', 'chantier - 010926(2).jpeg'), alt: 'Les bâtiments achevés, portes et volets installés'},
      {file: act('Actualités - Septembre 2026', 'chantier - 010926(3).jpeg'), alt: 'Façade du bâtiment achevé avec son préau'},
      {file: act('Actualités - Septembre 2026', 'chantier - 010926(4).jpeg'), alt: 'Vue d’ensemble des bâtiments achevés du collège'},
    ],
  },
  {
    title: 'La rentrée au collège de Lao',
    date: '2026-10-15',
    tag: 'Rentrée !',
    body: 'Le grand jour est arrivé : en octobre 2026, le collège de Lao a ouvert ses portes ! En fonction des besoins constatés sur place, deux classes ont ouvert pour cette première rentrée : une classe de 6ᵉ de 23 élèves et une classe de 3ᵉ de 7 élèves. Dans des salles tout juste achevées et équipées de leurs tables-bancs, ils ont repris le chemin de l’école, au plus près de chez eux. Premiers cours, premiers repas servis sur place, premiers sourires : un rêve devenu réalité pour toute la communauté de Lao, et pour toutes celles et ceux qui ont porté ce projet depuis la France.',
    photos: [
      {file: act('Actualités - Octobre 2026', 'ecole 5.jpeg'), alt: 'Premier cours de français au tableau noir, devant les élèves du collège', format: 'portrait'},
      {file: act('Actualités - Octobre 2026', 'ecole 4.jpeg'), alt: 'Les élèves en classe sous la nouvelle toiture, cahiers et manuels ouverts', format: 'portrait'},
      {file: act('Actualités - Octobre 2026', 'ecole 3.jpeg'), alt: 'Distribution des repas aux élèves sous le préau du collège', format: 'portrait'},
      {file: act('Actualités - Octobre 2026', 'ecole 6.jpeg'), alt: 'Les élèves installés dans la salle de classe lors de la rentrée'},
      {file: act('Actualités - Octobre 2026', 'ecole 7.jpeg'), alt: 'Les élèves à leur table pendant un moment de partage'},
      {file: act('Actualités - Octobre 2026', 'ecole 8.jpeg'), alt: 'Les élèves prennent leur repas dans la salle de classe'},
    ],
  },
]

const ACTIONS: {
  title: string
  emoji: string
  date: string
  category: 'collecte' | 'sensibilisation' | 'rencontre'
  impact?: string
  body: string
  photos: PhotoSeed[]
}[] = [
  {
    title: 'Grand loto solidaire',
    emoji: '🎟️',
    date: '2025-11-15',
    category: 'collecte',
    impact: '💶 Fonds reversés au projet de Lao',
    body: 'Une soirée conviviale ouverte à tous, avec de nombreux lots à gagner grâce à la générosité de nos partenaires locaux (dont Essentiel Bois, menuiserie-agencement). Une salle comble et une belle énergie collective pour cette première édition.',
    photos: [
      {file: nos('Novembre 2025', 'loto 1.jpeg'), alt: 'Animation du loto solidaire sur scène'},
      {file: nos('Novembre 2025', 'loto 2.jpeg'), alt: 'La salle comble pendant le loto solidaire'},
      {file: nos('Novembre 2025', 'loto 3.jpeg'), alt: 'L’équipe de bénévoles à la caisse du loto'},
    ],
  },
  {
    title: 'Soirée théâtre',
    emoji: '🎭',
    date: '2026-03-15',
    category: 'collecte',
    impact: '💶 Fonds reversés au projet de Lao',
    body: 'Une soirée spectacle organisée avec la formidable troupe de Chessy « Les tréteaux Cassissiens », pour réunir notre entourage autour du projet dans une ambiance chaleureuse tout en récoltant des dons.',
    photos: [
      {file: nos('Mars 2026', 'théatre.png'), alt: 'Soirée théâtre : présentation du projet sur scène devant le public', format: 'panoramique'},
    ],
  },
  {
    title: 'Présentations dans les écoles primaires',
    emoji: '🏫',
    date: '2026-04-15',
    category: 'sensibilisation',
    impact: '📣 Sensibilisation & pédagogie',
    body: 'Des membres de l’association interviennent auprès d’élèves d’écoles primaires françaises, de la maternelle au CM2, pour leur présenter le projet, sensibiliser à la solidarité internationale et échanger sur la vie quotidienne au Burkina Faso.',
    photos: [
      {file: nos('Avril 2026', 'anse 1.jpeg'), alt: 'Présentation du projet à des élèves de primaire'},
      {file: nos('Avril 2026', 'chatillon 2.jpeg'), alt: 'Élèves assis pour la présentation du projet'},
      {file: nos('Avril 2026', 'chatillon 4.jpeg'), alt: 'Présentation en classe de maternelle'},
    ],
  },
  {
    title: 'Matinée rougail saucisses — Charnay',
    emoji: '🌭',
    date: '2026-06-15',
    category: 'collecte',
    impact: '💶 Fonds reversés au projet de Lao',
    body: 'Un moment convivial et gourmand ouvert à toutes et tous, où petits et grands se retrouvent autour d’un repas partagé pour soutenir la construction du collège, avec le soutien de nombreux partenaires locaux.',
    photos: [
      {file: nos('Juin 2026', 'rougail 8.jpeg'), alt: 'L’équipe de l’association devant la banderole Projet Humanitaire à Charnay'},
      {file: nos('Juin 2026', 'rougail 1.jpeg'), alt: 'Préparation du riz pour la matinée rougail saucisses'},
      {file: nos('Juin 2026', 'rougail 11.jpeg'), alt: 'Stand de remerciements aux partenaires pendant l’événement'},
    ],
  },
]

const PARTENAIRES: {name: string; activity?: string; logo: string}[] = [
  {name: '2V Toitures', activity: 'charpente, couverture, zinguerie', logo: '2v-toitures.png'},
  {name: 'Essentiel Bois', activity: 'menuiserie agencement', logo: 'essentiel-bois.jpg'},
  {name: 'Le Pain du Gone', logo: 'le-pain-du-gone.png'},
  {name: 'Gusella Électricité Climatisation', logo: 'gusella.jpg'},
  {name: '2G Rénovation', logo: '2g-renovation.jpg'},
  {name: 'Articôp', logo: 'articop.png'},
  {name: 'BB Partners', logo: 'bb-partners.png'},
  {name: 'Ismerie', activity: 'audit, étude, conception, maîtrise d’œuvre', logo: 'ismerie.png'},
  {name: 'Groupe LR Technologies', logo: 'lr-technologies.png'},
  {name: 'Massé’Fer', logo: 'masse-fer.jpg'},
  {name: 'Sogelink', logo: 'sogelink.png'},
  {name: 'Synalp Ain', logo: 'synalp-ain.png'},
  {name: 'Calade Parquet', logo: 'calade-parquet.png'},
  {name: 'GAC Software', logo: 'gac-software.png'},
  {name: 'Prétext Infographie', logo: 'pretext.png'},
  {name: 'FPPI Rhône', activity: 'fourniture et pose de panneaux isothermes', logo: 'fppi-rhone.png'},
]

async function exists(type: string, field: string, value: string) {
  return Boolean(
    await client.fetch(`count(*[_type == $type && ${field} == $value]) > 0`, {type, value}),
  )
}

async function run() {
  console.log('Actualités')
  for (const a of ACTUALITES) {
    if (await exists('actualite', 'title', a.title)) {
      console.log(`  = ${a.title}`)
      continue
    }
    await client.create({
      _type: 'actualite',
      title: a.title,
      date: a.date,
      periodLabel: a.periodLabel,
      tag: a.tag,
      upcoming: false,
      body: a.body,
      photos: await photos(a.photos),
    })
    console.log(`  + ${a.title}`)
  }

  console.log('Actions')
  for (const a of ACTIONS) {
    if (await exists('action', 'title', a.title)) {
      console.log(`  = ${a.title}`)
      continue
    }
    await client.create({
      _type: 'action',
      title: a.title,
      emoji: a.emoji,
      date: a.date,
      category: a.category,
      impact: a.impact,
      body: a.body,
      photos: await photos(a.photos),
    })
    console.log(`  + ${a.title}`)
  }

  console.log('Partenaires')
  for (const [i, p] of PARTENAIRES.entries()) {
    if (await exists('partenaire', 'name', p.name)) {
      console.log(`  = ${p.name}`)
      continue
    }
    await client.create({
      _type: 'partenaire',
      name: p.name,
      activity: p.activity,
      order: (i + 1) * 10,
      logo: {
        _type: 'image',
        asset: {_type: 'reference', _ref: await upload(resolve(SEED, 'logos', p.logo))},
      },
    })
    console.log(`  + ${p.name}`)
  }
}

run().catch((err) => {
  console.error(err)
  process.exit(1)
})
