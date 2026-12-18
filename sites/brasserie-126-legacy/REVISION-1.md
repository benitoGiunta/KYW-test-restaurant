# Révision 1 · Brasserie 126 · legacy (ciblée : F1, F2)

| id | décision | changé (fichier) | preuve |
|---|---|---|---|
| F1-1 | corrige | `src/data/site.ts` : Tapas « Au chalet, au fond de la terrasse. », Cocktails « Au chalet, les soirs d’événement. », trio « Cocktails et tapas » → « Au chalet. » ; `Cuisine.astro` : « Des suggestions changent chaque semaine. » | grep `dist` : plus de « Au bar », « belle soirée », « bouge au fil » ; hypothèse « cocktails les soirs d’événement » à confirmer par la maison |
| F2-1 | corrige | `NonStop.astro` : mention `.fill` « À confirmer avec la maison » après l’affirmation | texte présent dans `dist/…/index.html` |
| F2-2 | impossible (décision orchestrateur) | aucun code : faillite SRL GODELFRAY (06/03/2026) à confirmer avant toute publication | voir RAPPORT.md:26 ; à trancher hors du site |
| F2-3 | corrige | `Colophon.astro` : `<footer>` → `<aside aria-label="Crédits">` (un `<div>` donnait la violation axe `region`) | axe complet accueil 1440 : 0 violation (avant : landmark-no-duplicate-contentinfo) ; privacy partage le composant, footer unique dans le HTML |
| F2-4 | corrige | `Terrasse.astro` ratio 21 / 9 ; `page.css` min-height 9 rem, libellé 16 px ; `Photo.astro` + `site.ts` libellé « Photo de la terrasse à fournir » | mesure 747 x 320 (avant 748 x 560) à 1440, 358 x 153 à 390 ; capture lue ; 0 débordement à 390 (scrollWidth 390) |
| F2-5 | corrige | `Base.astro` : canonical, `og:image` absolu, `twitter:card`, `og:url`, JSON-LD `Restaurant` (accueil seulement, horaires de `site.horaires`, sameAs Facebook) | grep `dist` : 1 `ld+json`, canonical et og:image présents ; `noindex` conservé |
| F2-6 | corrige | `page.css` : `.hero__photo` max 62 rem x 26 rem, alignée en haut (agrandissement x 1,54 → x 1,17) ; titre et alt inchangés | mesure 992 x 416 à 1440 ; capture lue ; 358 x 366 à 390 |

Vérifs : build OK, sloplint (src + URL, atmospheric) 0 FAIL, 3 WARN préexistants, 1 WAIVED (slot terrasse). F3 non traités (hors liste). Réserve de design : à 1440 la photo d’accroche laisse un vide à droite et sous elle ; la revue suivante dira s’il faut recentrer. DESIGN.md inchangé.
Publiable : oui sous réserve de la décision F2-2 (activité de l’établissement).
