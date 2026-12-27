# Revue raw-skills · Carré d'herbes · passe 3

Verdict : A_CORRIGER (0 F0, 0 F1, 1 F2, 5 F3)

Lecture en une ligne de l'idée du site : le menu vu comme un potager, une case par assiette, des étiquettes de semis et la tige tirée du logo.

Sources : QA-revue3.md et ses 3 planches (accueil, carte, 404 brute du serveur), `donnees.json`, `dossier.md`, `site-actuel/pages/_texte.txt`. Mesure maison : 5 pages (dont le vrai `404.html`) à 320, 359, 360, 390, 767, 768, 1024, 1100, 1180, 1280, 1366, 1440, 1920 et 2560 px, soit 70 cas ; captures de `/maison/`, `/infos/` et `404.html` à 390 et 1440 px.

## Scores /10
- Design : 8. Ouverture de la carte dégagée de 768 à 2560 px, façade sans carré vert, cases et photos cohérentes.
- Usabilité : 8. Sommaire visible sous l'en-tête à 320 px, téléphone sur chaque page, horaires lisibles au téléphone.
- Créativité : 7. L'idée « une case par assiette » reste propre au lieu ; `/infos/` et la 404 sont plus sages.
- Contenu : 8. Prix, plats, horaires, conditions et réservation conformes aux sources ; reste une phrase non prouvée sur Facebook.
- Technique : 9. 70 cas : 0 erreur console, 0 requête en échec, 0 débordement, 0 violation axe (320, 390, 1024, 1440), 1 seul `h1`, mention, logo et `noindex` partout, 0 lien interne mort ; LCP mobile 1,2 s et CLS 0 (QA, accueil et carte).

## Vérification de REVISION-2

| Id passe 2 | Annoncé | Constat |
|---|---|---|
| F1-1 chapeau de la carte sous la photo | corrigé | confirmé : jeu texte/photo de 26 px au minimum à 1024, 1100, 1180, 1280, 1366, 1440, 1536, 1920, 2560 ; captures 1024 et 1366 lisibles |
| F1-2 procédure non prouvée | corrigé | confirmé : « se décide » absent, titre « Réserver sa table » |
| F2-1 retouche sur la façade | corrigé | confirmé sur `/maison/` à 390 et 1440 px et au zoom : plus de carré vert ni de « Lunch 20€ », le logo du drapeau reste |
| F2-2 sommaire masqué à 320 px | corrigé | confirmé : après clic sur « Menus », en-tête collé jusqu'à 49 px, sommaire de 49 à 98 px et cliquable (320, 359, 360, 390) |

## Findings

### F0, F1
Aucun.

### F2 (mineur)
- **F2-1 · Affirmation non prouvée sur les actualités.** `src/pages/infos.astro:63` : « Les nouvelles du restaurant passent par sa page Facebook ». `dossier.md:38` ne donne que le profil (dernier post inconnu) et relève au contraire des actualités datées sur le site du restaurant (5/11/2026, 17/10/2026). Phrase non marquée illustrative (capture `/infos/` à 390 px). Elle était classée F3 en passe 2, donc hors périmètre de la révision ; une invention non marquée bloque « PUBLIABLE ».
  Correction : « Le restaurant est aussi sur Facebook ↗ » (même lien).

### F3 (finition)
- Au bureau, le sommaire de la carte colle à 76 px alors que l'en-tête mesure 83 px à 1440 et 90 px à 1920 (7 à 14 px passent dessous ; les liens restent visibles et cliquables).
- `src/pages/maison.astro:53` : « Apprentissage auprès d' » garde l'apostrophe droite.
- `src/pages/maison.astro:54` : « Perfectionnement · » répété trois fois.
- Carte : « Biche : biche en deux préparations » et « Poire : poire, crumble » redoublent le nom du choix.
- Replis WebP de plus de 600 Ko sur `/maison/` et `/infos/` (audit).

Retiré : « maison de maître » (F3 de la passe 2) figure dans `donnees.json`, champ `positionnement`.

Non retenu : `color-contrast` de la 404 du QA (404 racine servie par `serve.mjs` ; `404.html` du site : 0 violation) ; WARN robots, sitemap, tirets et répétitions des horaires ; « lien d'évitement pas en premier » du QA (déjà tranché en passe 2) ; chevauchements signalés par la mesure maison (éléments `li` contenant leur image, `h2` réservé aux lecteurs d'écran, carte du témoignage posée exprès sur la photo, lisible à 1024 et 1440).

## Ce qui est bien
1. Les rangées de cases par assiette avec le prix, au bureau comme au téléphone.
2. La carte : plat au choix, ajouts par formule, conditions du lunch et allergies clairement séparés.
3. L'en-tête mobile réduit à une rangée collée, jusqu'à 320 px.
