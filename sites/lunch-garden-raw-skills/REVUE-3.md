# Revue raw-skills · Lunch Garden (Jambes) · passe 3

Verdict : **A_CORRIGER** (0 F0, 0 F1, 1 F2, 8 F3)

Lecture en une ligne : la brasserie familiale racontée par « l'assiette cerclée de vert » et la table ronde (photos cerclées, bords courbes, arc de la journée sur la carte).

Le seul point qui empêche PUBLIABLE est un débordement horizontal de 1 à 2 px sur la carte entre 861 et 874 px (le critère exige 0 débordement).

## Scores /10
- Design : 7,5. Palette, typographie et photos tenues sur les planches ; arc de la carte réduit à des tronçons vers 861 px.
- Usabilité : 8. Index et arc marquent la bonne rubrique sur tous les clics et ancres testés de 320 à 1920 px.
- Créativité : 7. L'assiette cerclée reste un vrai parti pris ; le cadran des Infos reste un décor.
- Contenu : 8. Plus aucun plat à période close trouvé ; les moules montrées à l'accueil figurent à la carte.
- Technique : 9. 0 lien interne mort, 0 erreur console ni réponse >= 400, CLS 0, LCP mobile 1,07 s, ~646 Ko, axe sans violation sérieuse.

## Corrections de REVISION-2 : les 3 vérifiées et tenues
- F1-1 : 0 « Civet », « Orloff », « chèvre » dans le texte des 5 pages. Les dates restantes de `menu-payload.json` ne sont pas échues (scampi, rumsteak, pâtes aux truffes : 30/11/2027 ; moules : 30/09/2027).
- F2-1 : 320, 390, 768, 861, 1024, 1440, 1920 px : clics index et arc, chaîne de clics, ancres directes, haut de page non marqué, 0 écart de marquage, 0 erreur JS. Défilement à la molette : les 6 rubriques en mobile, la première de chaque rangée à partir de 768 px.
- F2-2 : « Moules, en saison · Avec frites à volonté », sans prix, dans Lunch & Dîner (capture ciblée 1440).

## Méthode et limites
QA-revue3.md et planches (accueil, carte, build du 02/01 postérieur aux sources). Scripts ciblés sur les 5 pages (`.logs/p3-idx.log`, `p3-gen.log`, `p3-shot.log`, `p3-ov.log`) : axe à 390 et 1440, débordement à 320, 390, 861, 1440. Liens externes non testés.
Faux positifs du QA : « 404 » capturée = réponse brute de `serve.mjs` ; « tirets » = plages horaires ; sitemap présent dans `dist/`.

## Findings

### F2 (mineur)
- **F2-1 · Débordement horizontal de la carte, 861 à 874 px.** `scrollWidth - clientWidth` = 2 px à 861, 1 px de 864 à 873 ; `scrollX` atteint 2. Élément : `.journee__arret` « Menus et deals » (bord droit à 863 px). Au même format, l'arc n'est plus que des tronçons derrière les libellés. `src/styles/global.css:145-151`. Reliquat de la passe 2 (F3-6), remonté en F2 car il bloque le critère « 0 débordement ». Attendu : faire passer la liste verticale jusqu'à ~900 px (media de la ligne 151) ou réduire `.journee` de quelques pixels de chaque côté ; vérifier de 861 à 900 px.

### F3 (finition)
- **F3-1** Maison : guillemets détachés (« » fermant de « Resto GB » à la ligne à 1440 ; « ouvrant seul en fin de ligne à 390). `src/pages/maison.astro:34`, U+00A0 à l'intérieur. Reliquat.
- **F3-2** Infos : cadran horaire sans repères 0/6/12/18. Reliquat.
- **F3-3** axe `landmark-no-duplicate-contentinfo` (modéré, `.pied`) sur les 5 pages. Reliquat.
- **F3-4** JSON-LD `acceptsReservations: false` alors que les groupes réservent (`src/layouts/Base.astro`, vers la ligne 32). Reliquat.
- **F3-5** Accueil 390 : la pastille « On s'y retrouve tous » couvre un des enfants en bas de la photo. Reliquat.
- **F3-6** Carte 390 : « Classiques belges » passe sous sa pastille « Aussi à emporter », les autres arrêts tiennent sur une ligne. Reliquat.
- **F3-7** Infos : « On vous garde une place à la grande table » (`src/pages/infos.astro:73`) laisse entendre une réservation, alors que la même page dit « Sans réservation pour les familles ». Attendu : « Une place vous attend à la grande table » ou « Venez à la grande table ».
- **F3-8** Salade chèvre et pommes : retirée par précaution, mais la rubrique permanente « Salades » de `menu-payload.json` la liste avec les pêches au thon et le saumon fumé ; la date du 03/01/2027 vient d'une fiche séparée. À confirmer auprès du restaurant ; aucun fait faux à la laisser absente.

## Ce qui est bien (à ne pas casser)
1. Index et arc de la carte : marquage juste au clic, à l'ancre et au défilement, en-tête compact sur mobile.
2. Offres complètes avec leurs conditions, renvoi au téléphone pour les jours de fête, plus de contenu périmé.
3. Mention, logo KYW, noindex et un seul h1 sur les 5 pages ; hero recomposé sur mobile.
