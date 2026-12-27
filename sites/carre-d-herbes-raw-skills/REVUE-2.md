# Revue raw-skills · Carré d'herbes · passe 2

Verdict : A_CORRIGER (0 F0, 2 F1, 2 F2, 4 F3)

Lecture en une ligne de l'idée du site : le menu vu comme un potager, une case par assiette, des étiquettes de semis et la tige tirée du logo.

Sources : QA-revue2.md, `donnees.json`, `dossier.md`, `site-actuel/pages/_texte.txt`. `/maison/` et `/infos/` n'étaient pas capturées par le QA : mesure maison des 5 pages (dont `404.html` réel) à 320, 360, 390, 767, 768, 1024, 1280, 1440 et 1920 px.

## Scores /10
- Design : 7. Palette, cases et photos cohérentes, hero d'accueil dégagé ; le chapeau de la carte passe encore sous la photo et la façade porte une retouche visible.
- Usabilité : 7. Téléphone partout, horaires lisibles à 390 px, en-tête mobile réduit à 49 px (360 à 767 px) ; sommaire de la carte caché à 320 px.
- Créativité : 7. L'idée « une case par assiette » est propre au lieu et moins surjouée sans les numéros de rang.
- Contenu : 7. Plat au choix, conditions, parking et bon cadeau sont conformes à la source ; reste une procédure non prouvée.
- Technique : 9. 45 cas page x largeur : 0 erreur console, 0 requête en échec, 0 débordement, 0 violation axe (390, 1024, 1440), 1 seul `h1`, mention, logo et `noindex` partout ; LCP mobile 1,2 s et CLS 0 (QA).

## Vérification de REVISION-1

| Id passe 1 | Annoncé | Constat |
|---|---|---|
| F0-1 plat au choix | corrigé | confirmé sur la carte (bureau et mobile), Poisson absent des ajouts |
| F1-1 « Lunch 20€ » | corrigé | texte effacé, mais la retouche laisse un artefact (F2-1) |
| F1-2 fêtes à emporter | corrigé | confirmé : 0 « à emporter », 0 « Fêtes » dans le HTML |
| F1-3 conditions | corrigé | confirmé, conforme à `_texte.txt` (carte et Infos) |
| F1-4 texte du hero | corrigé | confirmé à l'accueil de 768 à 2560 px ; même défaut sur la carte (F1-1) |
| F2-1 « Dessert » | corrigé | confirmé |
| F2-2 ris de veau | sans objet | confirmé |
| F2-3 horaires | corrigé | confirmé à 390 px (un jour par ligne) |
| F2-4 JSON-LD horaires | corrigé | confirmé (3 spécifications, conformes aux horaires) |
| F2-5 en-têtes mobiles | corrigé | confirmé de 360 à 767 px ; pas à 320 px (F2-2) |
| F2-6 vocabulaire « Rang » | corrigé | confirmé : 0 « Rang n », 404 reformulée |
| F2-7 parking, espèces | corrigé | confirmé |
| F2-8 chef sur l'accueil | corrigé | confirmé |

## Findings

### F1 (majeur)
- **F1-1 · Sur la carte, le texte d'ouverture passe sous la photo.** `src/styles/site.css:220-221` : le texte occupe les colonnes `1 / 9` et la photo `8 / 13`, donc la colonne 8 est partagée. Mesure : chapeau recouvert de 35 px à 1024, 57 px à 1100, 26 px à 1180 ; titre recouvert de 34 px à 1366. À 1024 px, « mets et » est illisible sous l'assiette noire (capture de fenêtre).
  Correction : `grid-column: 1 / 8` pour `.ouverture--carte .ouverture__texte` (ou photo en `9 / 13`), puis vérifier 1024, 1100, 1180, 1280 et 1366 px.
- **F1-2 · Procédure non prouvée.** `src/pages/carte.astro:102` : « Le nombre d'assiettes se décide sur place. » Aucune trace dans `dossier.md`, `donnees.json` ni `_texte.txt` (le seul « sur place » concerne les fêtes à emporter). La phrase n'est pas marquée illustrative ; un client peut réserver en comptant choisir à table. Présente dès la passe 1, non relevée alors.
  Correction : retirer la phrase, garder `site.reservationPhrase`, et adapter le titre « Choisir son menu à table » (« Réserver sa table »).

### F2 (mineur)
- **F2-1 · Retouche visible sur la façade.** `src/assets/photos/06-facade-maison.webp`, `/maison/` à 390 et 1440 px : un carré vert dépasse du bord gauche du drapeau, en plein ciel, et des taches floues restent à l'emplacement de l'ancien texte. L'original de `data/` n'a pas ce carré.
  Correction : reprendre la retouche à partir de l'original en limitant le masque à l'intérieur du drapeau, ou recadrer pour sortir le drapeau, ou retirer la photo.
- **F2-2 · À 320 px, le sommaire de la carte est masqué par l'en-tête.** La navigation passe sur deux lignes : en-tête de 149 px, `top: -3.5rem` (`site.css:95`), donc 93 px restent collés alors que le sommaire colle à 49 px (49 à 98). Capture après clic sur « Menus » : aucun sommaire visible.
  Correction : garder pages et « Réserver » sur une ligne sous 22,5rem (écarts et corps réduits).

### F3 (finition)
- Au bureau, le sommaire colle à 76 px (`--entete`) alors que l'en-tête mesure 83 px à 1440 et 90 px à 1920 : 7 à 14 px passent dessous.
- Qualificatifs déduits : « maison de maître » (`maison.astro:14` et `:18`, absent du dossier) ; « Les nouvelles du restaurant passent par sa page Facebook » (Infos).
- « Apprentissage auprès d' » garde l'apostrophe droite (`maison.astro:53`) ; « Perfectionnement · » répété trois fois.
- Replis WebP de plus de 600 Ko sur `/maison/` et `/infos/` (audit).

Non retenu : `color-contrast` de la 404 du QA (404 racine de `serve.mjs` ; `404.html` du site : 0 violation), WARN robots, sitemap, tirets des horaires et répétitions d'heures, « lien d'évitement pas en premier » du QA (au clavier il est bien le premier arrêt).

## Ce qui est bien
1. Les rangées de cases par assiette avec le prix, au bureau comme au téléphone.
2. La carte dit maintenant clairement ce qu'on reçoit : plat au choix, ajouts réservés aux menus en 4 et 5 assiettes.
3. Les horaires en liste sur mobile et la réservation par téléphone visible partout.
