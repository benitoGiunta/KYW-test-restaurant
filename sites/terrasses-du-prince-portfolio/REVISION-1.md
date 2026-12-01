# REVISION-1 — terrasses-du-prince · portfolio

Rebuild final : `pnpm build:site` OK (7 pages). Mesures : script Playwright maison sur 6 pages × 390/360/1440 px (axe color-contrast, heading-order, region, landmark-no-duplicate-contentinfo, aria-prohibited-attr ; scrollWidth ; recherche des notes de suivi dans le texte rendu) ; capture ciblée de /salle/ à 1440.

| id | décision | changé (fichier) | preuve |
|---|---|---|---|
| F1-1 | corrigé | `src/data/site.ts` : égalité stricte sur « Rigatoni all'arrabbiata » ; vignette « Cocktail Maison » retirée (photo non prouvée) | plus de vignette sur les Rigatoni jambon-fromage (code) |
| F1-2 | corrigé | `base.css` : `.clair .formule__desc, .clair .formule__quand` en `--c-clair-muted` (5,6:1) | axe color-contrast : 0 violation, 6 pages × 3 largeurs |
| F2-1 | corrigé | `site.ts` (retrait, histoire, équipe « presse, 2022 »), `histoire.astro` (badge « rôle illustratif » retiré) ; `placeholder` gardé en données | recherche « à confirmer / illustratif / millésime » dans le texte rendu : 0 sur 18 mesures |
| F2-2 | corrigé | `Lignes.astro` : prix « a · b » rendu sur deux lignes (spans bloc) | /carte/ 390 px : « 1 pièce 11 € » / « 2 pièces 17 € » |
| F2-3 | corrigé | `base.css` : nav mobile sur une 2e rangée avec les 5 liens ; `--header-h` pour les onglets sticky | 390 : 5 liens visibles (right max 374) ; 360 : scrollWidth 360 ; en-tête 73 px, onglets top 72,8 px |
| F2-4 | corrigé | `base.css` : galerie en grille uniforme 4×2 (8 vignettes, plus de trou) ; `salle.astro` : hero 21/9 recadré en bas | rects 4×2 alignés ; capture : salle et cave visibles sous le plafond |
| F2-5 | corrigé | `reservation.astro` : formulaire factice retiré, deux boutons (Tablebooker, appel) gardés | grep : plus de `data-reservation` dans la page |
| F2-6 | corrigé | `Footer.astro` : `<footer>` du site en `<section aria-label>` ; `Header.astro` : `.etat` en `role="region"` ; `base.css` : h2 d'onglet masqué en sr-only au lieu de display:none (corrige heading-order) | axe : 0 violation sur region, contentinfo, heading-order |
| F2-7 | non traité individuellement | contrastes « à vérifier » et aria-prohibited-attr : 0 violation axe après correction ; incomplets non remesurés nœud par nœud | axe aria-prohibited-attr : 0 |

Bilan : 9 corrigés, 0 refusé, 0 impossible (F2-7 vérifié par axe seulement). DESIGN.md inchangé. Hypothèse : la photo cocktail n'est pas rattachable au plat « Cocktail Maison », vignette retirée plutôt que marquée.
