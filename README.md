# Une école et des rêves — site web

Monorepo :

| Dossier   | Rôle                                                                 |
| --------- | -------------------------------------------------------------------- |
| `web/`    | Site Next.js 16 (App Router, React 19, Tailwind v4, Biome)          |
| `studio/` | Sanity Studio autonome (projet `kc38tbiy`, dataset `production`)    |
| `media/`  | Photos sources fournies par l'association (utilisées par le seed)   |

**Next.js possède la structure du site, Sanity le contenu qui change souvent** :
les actualités (`actualite`), les actions en France (`action`) et les partenaires
(`partenaire`). Le reste (accueil, projet initial, don, contact) est dans le code.

## Commandes

```bash
pnpm --dir web dev          # site sur http://localhost:3000
pnpm --dir web build
pnpm --dir web lint         # Biome

pnpm --dir studio dev       # Studio sur http://localhost:3333
pnpm --dir studio deploy    # publier le Studio sur *.sanity.studio
pnpm --dir studio schema:deploy
pnpm --dir studio seed      # importer le contenu initial (idempotent)
```

## Pages

`/` · `/actualites` → `/actualites/<année>` · `/projet-initial` · `/nos-actions` ·
`/contact` · `/faire-un-don`

Les années d'actualités (menu « Actu 2026 / Actu 2027 ») sont calculées depuis
Sanity : chaque année qui a une actualité, plus l'année suivante (page « à venir »).

## Mise en production (Vercel)

Variables d'environnement : voir `web/.env.example`.

- **Contenu** : les pages sont mises en cache 1 h. Pour une mise à jour immédiate,
  créer un webhook Sanity (sanity.io/manage → API → Webhooks) :
  URL `https://<domaine>/api/revalidate?secret=<SANITY_REVALIDATE_SECRET>`,
  déclencheurs create/update/delete, filtre
  `_type in ["actualite", "action", "partenaire"]`, projection `{_type}`.
- **Formulaire de contact** : aucun service à configurer, il ouvre la messagerie
  du visiteur (`mailto:`) vers l'adresse définie dans `web/src/lib/site.ts`.
- **CORS** : ajouter l'URL du Studio déployé si besoin (sanity.io/manage → API).
