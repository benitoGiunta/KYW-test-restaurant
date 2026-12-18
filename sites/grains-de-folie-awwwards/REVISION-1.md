# Révision 1 · Grains de Folie awwwards (corrige REVUE-1)

| id | décision | changé (fichier) | preuve |
|---|---|---|---|
| F1-1 horloge sur le texte | corrige | `Header.astro` : l'horloge sort du `<header>` (frère fixe), `site.css` : fond plein nappe, texte tablier, filet, centrée, plus de `mix-blend-mode` sur elle (brand/nav gardent la différence, ils s'écartent au défilement) | axe `color-contrast` : 0 violation sur 5 pages x 390/360/1440 x 3 défilements ; capture carte 390 à 900 px : horloge lisible ; pas de chevauchement avec marque ni menu (390 et 360). Limite : la boîte pleine masque localement un titre qui passe dessous (lisible, pas mélangé) |
| F1-2 bouton plein | corrige | `site.css` : `.btn--fill` texte #fff (sections nappe), tablier conservé en `[data-ton='tablier']` | blanc sur #a83808 = 6,5:1 ; axe 0 violation |
| F1-3 portraits nommés | corrige | `histoire.astro` : légende « Portraits illustratifs : identités à confirmer avec le client », rail « L’équipe / Noms et rôles du site du client » | grep dist, capture non refaite |
| F1-4 défileurs | corrige | `index.astro` (`.feuille`), `carte.astro` (`.circule`) : `tabindex="0"` + `aria-label` | axe `scrollable-region-focusable` : 0 à 390/360. Effet de bord : un arrêt de tabulation inutile en bureau |
| F2-1 accent 4,46:1 | corrige | `tokens.css` : `--orange-jour` #b8400c → #a83808 | 5,2:1 sur nappe, 4,61:1 sur #e4d7cd (`is-now`) ; axe 0 |
| F2-2 déductions | corrige | `Footer.astro`, `reservation.astro` (« Pas de comptoir ouvert au public »), `histoire.astro` (« L’équipe de Grains de Folie. », concepts d’hiver « cités par le site du client »), `site.ts` | grep `rendez-vous` dans dist : 0 |
| F2-3 contact non tranché | corrige | `Footer.astro` : « Adresse et téléphone à confirmer avec le client. » (5 pages) | grep dist |
| F2-4 objet de repos 1280x720 | corrige | `site.css` (bloc fin de fichier) : hero resserré si hauteur ≤ 820 px (padding, gap, h1 en `21vh`) | feuille/aiguille à y = 612 (avant 743) à 1280x720 ; 1440x900 inchangé (801) ; 390 : scrollWidth 390 |
| F2-5 double contentinfo | corrige | `Footer.astro` : `<section aria-label="Contact et zone desservie">` | axe `landmark-no-duplicate-contentinfo` et `region` : 0 |

Bilan : 9 corrigés, 0 refusé, 0 impossible. F3 non traités (hors liste). Rebuild via q.sh OK, `pnpm index` fait. DESIGN.md inchangé (palette : orange du jour assombri de 8 % en luminosité, même teinte).
Hypothèse : tabindex sur les listes en bureau accepté faute de mieux.
