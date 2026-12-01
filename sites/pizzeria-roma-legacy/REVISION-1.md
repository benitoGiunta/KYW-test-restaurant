# Révision 1 · legacy · Pizzeria Roma (F0, F1, F2 seulement)

| id | décision | changement | preuve |
|---|---|---|---|
| F1-1 bandes blanches | corrige | `public/photos/{comptoir,ravioles,salle,camionnettes}.webp` rognés (PIL, colonnes > 97 % blanches + 4 px) ; `w`/`h` mis à jour dans `src/data/site.ts` (874x642, 862x642, 569x514, 1154x467) | mesure sur `dist/` : 20 premières/dernières colonnes à 0 à 1,2 % de pixels > 240 (arrondi du bord incliné de `salle`) ; capture `sur-place` 1440/390 prise |
| F2-1 coquilles | corrige | `src/data/carte.json` : Méridional, Salades de pâtes, Pâtes, mayonnaise, « veau, braisé » | grep : plus de « pates/Pates/moyonn/Meridional » dans les textes |
| F2-2 double contentinfo | corrige | `src/components/Footer.astro` : `<footer>` du site en `<section aria-label>` (kyw-footer inchangé) | axe complet, 7 pages x 1440/390 : 0 violation (donc pas de `region`) ; 1 seul `<footer>` par page |

F3 non traités (consigne : F0 à F2). Build OK. Hypothèse : l'accueil (cadre 21/8, cover) reste correct après rognage car le recadrage ne retire que des marges blanches. Sloplint non relancé (aucun changement de style).
