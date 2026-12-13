# Révision 1 · Bos Taurus · awwwards
Build : `pnpm build:site sites/bos-taurus-awwwards` OK (5 pages). Vérification ciblée uniquement (pas de QA complète).

| id | décision | changé (fichier) | preuve |
|---|---|---|---|
| F0 | rien à faire | - | revue : aucun bloquant |
| F1-1 | corrigé | `src/pages/histoire.astro` : « se découvre sur place » remplacé par « La carte des boissons ne figure pas dans nos sources. » | grep `dist/` : 0 occurrence de l'ancienne phrase |
| F2-1 | corrigé | `src/styles/site.css` : `.page-tete h1 { padding-top: 0.22em }` (le É déborde dans la marge de l'h1, plus sur l'eyebrow) | capture 1440 : accent libre au-dessus du h1, eyebrow lisible ; scrollWidth = largeur à 1440/390/320 |
| F2-2 | corrigé | `src/pages/index.astro` : légende « semaines de maturation, côte Himmerland » ; texte : Himmerland maturée 4 à 6 semaines, Rubia Gallega « maturée » sans durée | grep source |
| F2-3 | corrigé | `index.astro` (hero, registre) et `carte.astro` (chapeau) : « les pièces d'exception » au lieu de « chaque pièce / chaque viande » | grep source |
| F2-4 | corrigé | `histoire.astro` : label « À compléter avec le restaurant », texte neutre « restent à renseigner… (contenu illustratif en attendant) », plus de « nous/nos sources » dans ce bloc (hors phrase boissons, F1-1, qui garde « nos sources » comme la revue le proposait) | grep `dist/` : 0 « ne savons pas » |
| F2-5 | corrigé | `src/components/Footer.astro` : `<footer class="pied">` devient `<section aria-label="Coordonnées et liens">`, `KywFooter` sorti de la section (seul `<footer>` de la page) ; `carte.astro` : `aria-labelledby` = titre + sous-rubrique (id `r-<id>-s`) | axe (4 règles landmark + region) sur 5 pages : 0 violation, 1 `<footer>` par page |
| F2-6 | refusé (non bloquant) | - | revue : aucun nœud < 12 px, lisible ; pas de changement de DA |

Bilan : 6 corrigés, 1 refusé, 0 impossible. F3 non traités (hors périmètre), sauf F3-2/F3-3/F3-4 laissés. Hypothèse : « maturée » de la Rubia Gallega gardé (dossier). DESIGN.md inchangé.
