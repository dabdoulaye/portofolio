# Portfolio — Abdoulaye Diallo

Site vitrine freelance, bilingue FR/EN, statique. Astro 7, îlots React 19, Motion, CSS natif avec design tokens.

## Démarrer

| Commande | Effet |
| --- | --- |
| `npm install` | Installe les dépendances (Node 22.23.4 ou plus). |
| `npm run dev` | Serveur local sur http://localhost:4321. |
| `npm run build` | Génère le site statique dans `dist/`. |
| `npm run preview` | Sert `dist/` en local. |
| `npm run check` | Vérifie les types (Astro + TypeScript). |
| `npm run og` | Régénère l'image Open Graph, les icônes et le grain. |

## Modifier le contenu

| Je veux changer… | Fichier |
| --- | --- |
| Nom, e-mail, réseaux, URL du site, disponibilité | `src/config/site.ts` |
| Un projet | `src/content/projects/{fr,en}/<slug>.md` |
| Une expérience | `src/content/experience/{fr,en}/<fichier>.md` |
| Un article | `src/content/blog/{fr,en}/<slug>.md` |
| Compétences, bandeau, chiffres clés | `src/data/skills.ts` |
| Libellés d'interface | `src/i18n/ui.ts` |
| Couleurs, typo, espacements | `src/styles/global.css` (tokens en tête de fichier) |
| CV PDF | `public/cv/` |

Le même nom de fichier dans `fr/` et `en/` relie les deux traductions. Les champs sont validés au build par `src/content.config.ts`. Tout contenu marqué `sample: true` affiche un badge « Contenu d'exemple » : à remplacer.

## Architecture

```
src/
  config/site.ts        source unique des infos globales
  content/              Markdown, un dossier par langue
  content.config.ts     schémas des collections
  components/
    layout/             en-tête, pied, SEO, thème
    sections/           sections de l'accueil
    ui/                 briques réutilisables
    react/              îlots React (hydratés seulement si visibles)
  views/                pages complètes, partagées FR/EN
  pages/                routes (FR à la racine, EN sous /en/)
  i18n/                 libellés et routes localisées
  lib/                  accès au contenu, JSON-LD
  scripts/reveal.ts     animations au défilement (Motion sans React)
```

Règle de performance : le JavaScript est réservé à l'interaction. Une animation décorative se fait en CSS ou avec Motion « vanilla ». React sert aux composants à état (`client:visible`).

## SEO et agents IA

- Balises canoniques, `hreflang` FR/EN, Open Graph, JSON-LD (`Person`, `WebSite`, `ProfilePage`, `ProfessionalService`, `BlogPosting`, `BreadcrumbList`).
- `sitemap-index.xml`, `robots.txt` (ouvert à tous les robots) et `llms.txt`, générés au build depuis le contenu.

## Qualité

La CI GitHub Actions (`.github/workflows/ci.yml`) vérifie les types, construit le site et lance Lighthouse CI. Seuils dans `lighthouserc.json` : performance ≥ 95, accessibilité, bonnes pratiques et SEO = 100.

## Déploiement (Cloudflare Pages)

1. Cloudflare > Workers & Pages > Créer > Pages > connecter ce dépôt GitHub.
2. Préréglage « Astro ». Commande `npm run build`, dossier `dist`. Variable `NODE_VERSION=22`.
3. Une fois le domaine acheté : le relier au projet Pages, puis mettre l'URL dans `src/config/site.ts`.

Les en-têtes de sécurité et de cache sont dans `public/_headers`.
