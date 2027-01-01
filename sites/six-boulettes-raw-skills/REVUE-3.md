# Revue raw-skills · 6Boulettes · passe 3

Verdict : PUBLIABLE (0 F0, 0 F1, 1 F2, 6 F3)

Lecture en une ligne de l'idée du site : le bol rond est la forme de tout le site (photos rondes, plat en quatre quarts) et on « compose » son plat étape par étape.

## Scores /10

- Design : 7. Les 5 pages tiennent de 320 à 1920 px sans chevauchement de texte ; à 1440, La maison garde un h1 sur trois lignes et la carte des rangées orphelines (bols 5 + 2, desserts 2 + 1).
- Usabilité : 7. Ancres de la carte sous l'en-tête, téléphone cliquable partout ; le numéro est coupé en deux dans les boutons d'appel sur petit écran.
- Créativité : 6. Le plat en quatre quarts porte le site ; le reste est sage.
- Contenu : 7. Prix de la carte conformes à `donnees.json`, potage et bon cadeau sortis de la liste des desserts.
- Technique : 8. Build OK, `dist/` inchangé ; 0 erreur console, 0 requête en échec, 59 liens dont 0 mort, 0 débordement ; LCP mobile 1,2 s et CLS 0 (QA).

## Corrections annoncées par REVISION-2

| id | état | preuve |
|---|---|---|
| F1.1 nom sur prix (accueil) | vérifié | rectangles nom / prix sans intersection à 320, 340, 360, 375, 384, 385, 390, 430, 768, 1024, 1440, 1920 ; prix sous le nom jusqu'à 384 px, à droite dès 385 px (écart minimal 19 px) ; aucun mot coupé |
| F1.2 potage et bon cadeau sous « Desserts » | vérifié | la liste « Desserts faits maison » compte 6 desserts ; « Et aussi » (h3) : potage 3,90 € et bon cadeau, photo du potage à côté (390 et 1440) |

Pas de régression constatée : 5 pages x 12 largeurs, 0 chevauchement de texte visible, 0 image réduite ou absente ; `h1` unique, `noindex`, mention et logo KYW partout.

## Findings

### F2

1. **Numéro de téléphone coupé dans les boutons d'appel** (« 0496 49 07 / 89 »). `src/pages/index.astro:38` et `:107` à 320, 340, 360 et 375 px ; `src/pages/maison.astro:52` à 320 px. Preuve : captures des deux boutons de l'accueil à 375 px, et rectangles du numéro sur deux lignes. Le lien `tel:` reste juste. Correction : espaces insécables dans `telLocal` (`src/data/site.ts:11`), ou `white-space: nowrap` comme déjà fait dans `carte.astro:125` ; vérifier à 320 et 375.

### F3 (restes de la passe 2, hors révision, sauf la rangée des desserts)

2. Carte au téléphone : la barre des rubriques ne suit pas la section lue (à 390 px, « Boissons » commence à x = 472, hors cadre).
3. La maison à 1440 : « Chez les / frères / Marteleur » sur trois lignes.
4. axe `landmark-no-duplicate-contentinfo` (modéré), 5 pages à 390 et 1440 : `.pied` et `kyw-footer` sont deux `<footer>` de premier niveau.
5. Français : « boulettes (…) composées en quatre étapes » (`index.astro:35`, c'est le plat qui se compose) ; « Chèques-repas » avec majuscule au milieu de l'énumération (`site.ts:109`).
6. Accueil au chargement à 1440 : le bouton d'en-tête masqué garde sa place, la navigation s'arrête avant le bord droit.
7. Carte : bols en 5 puis 2 à 1440 ; trois photos de desserts en 2 puis 1 à 390 et 1440.

## Ce qui est bien (à ne pas casser)

1. Le repli de la liste des bols sous 24 rem : lisible dès 320 px, inchangé au-delà.
2. La carte : barre des rubriques collée, ancres qui tombent sous l'en-tête (h2 à 162 px, barre à 107 à 114 px).
3. Faits et mentions : téléphone, horaires et prix justes, `noindex`, mention et logo KYW sur les 5 pages.

## Limites

- Planches QA : accueil, carte et 404 brute de `serve.mjs`. Sa violation `color-contrast` (QA-revue3) vient de cette 404 racine, pas de celle du site (`/404.html` : seule la violation modérée du point 4). La maison, Infos et `/404.html` : captures de cette revue.
- Non remesurés ici (inchangés par la révision) : survol des quatre quarts, mouvement réduit, clavier, LCP et CLS (chiffres du QA).
- Avertissements de l'audit écartés : les tirets demi-cadratins sont ceux des plages horaires (0 tiret cadratin), `sitemap-index.xml` est bien produit.
