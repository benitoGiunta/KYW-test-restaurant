# Revue raw-skills · Chez Guillaume · passe 2

Verdict : PUBLIABLE (aucun F0 ni F1 ; 2 F2 et 6 F3 à traiter si une passe est prévue)

Lecture en une ligne de l'idée du site : le restaurant mis en scène (rideaux, arche, arcs du mur de scène, rampe de projecteurs qui raconte la semaine), du dîner au micro.

Scores /10
- design : 7,5. La scène d'accueil et la rampe sont propres au lieu ; le titre mord encore sur le bas de la photo (`hero.png`, plis 360 et 390).
- usabilité : 8. Semaine verticale et complète sur téléphone, bouton dans le premier écran (bas à 601/640 et 610/664) ; la condition de réservation du brunch manque.
- créativité : 7. La rampe comme calendrier tient maintenant à toutes les largeurs.
- contenu : 8. Faits, carte et buffet de janvier conformes ; une condition omise, une répétition.
- technique : 9. Axe 0 violation sur 30 cas (5 pages x 360 à 1920 px), 0 erreur console, 0 débordement de page, 0 lien interne mort ; CLS 0, LCP mobile 0,9 s (QA).

Vérifications : build OK (QA, `dist/` plus récent que `src/`) ; mention, logo KYW, `noindex`, un seul `h1` sur les 5 pages ; `maison/`, `infos/`, `404.html` (absentes du QA) mesurées et capturées ici. La violation axe de la « 404 » du QA vient de la réponse générique du serveur, pas du `404.html` du site (0 violation). Liens externes non retestés.

## Corrections de REVISION-1

| id | état | preuve |
|---|---|---|
| R1 | tenu | mardi allumé, titre « La semaine sous les projecteurs », « Certains lundis / mardis » (voir N4) |
| R2 | tenu | liste verticale à 390, une lampe par ligne, aucun défilement horizontal de 360 à 1920 |
| R3 | tenu | blocs Privatiser et Bon cadeau sur infos, ancre `#offres` présente, renvoi depuis l'accueil, Saint-Aubain |
| R4 | tenu | les 9 entrées du buffet = relevé `restaurant-2027-01` ; 0 pancakes, 0 viennoiseries |
| R5 | tenu | 0 « 11 h 30 – 14 » |
| R6 | tenu | rues et épingle retirées (aspect du panneau : N6) |
| R7 | tenu | 4 articles, dates conformes à `donnees.json` |
| R8 | tenu | axe 0 |
| R9 | tenu | `openingHoursSpecification` : 7 entrées, 18:00-00:00 en semaine |
| R10 | tenu | valeurs en double retirées (reste N5) |
| R11 | tenu | en-tête 82 px ; bouton 550-601 (360x640), 559-610 (390x664) |
| R12 | partiel | arcs fondus sur les côtés ; le titre chevauche toujours le bas de la photo (N2) |
| R13 | tenu | vignettes absentes |
| R14 | tenu | survol du mail visible (fond + soulignement 3 px), numéro sur une ligne à 360 et 390 (reste le logo : N3) |
| R15 | tenu | 0 apostrophe droite (texte, alt, méta) |

## Findings

F0 : aucun. F1 : aucun.

### F2

**N1 · Brunch : condition de réservation omise** (`src/pages/infos.astro`, `carte.astro`)
- Preuve : le site dit « Par e-mail ou par téléphone. Buffet de 11 h 30 à 14 h. » Le client écrit (`site-actuel/infos.json`) : « buffet brunch non obligatoire, contactez-nous par mail ou téléphone pour réserver votre table après avoir réservé en ligne votre spectacle ».
- Correction : « Réservez d'abord votre spectacle en ligne, puis votre table par e-mail ou par téléphone. Le buffet n'est pas obligatoire. »

**N2 · Le titre d'accueil mord sur la photo** (`global.css:65-66`, `.scene__niche img`, reste de R12)
- Preuve : `hero.png` (1440) et plis 360/390 : les hampes de « Chez Guillaume » passent sur la bande sombre du bas de l'image (silhouettes du public), qui finit en rectangle gris à bords droits.
- Correction : descendre le titre sous l'image, ou fondre le bas sur 30 % au lieu de 14 %.

### F3

- **N3** Lien-logo de l'en-tête haut de 21 px sous 768 px (23 px à 768), seuil 24 : ajouter un `padding-block`.
- **N4** La semaine titre le mardi « Sans repas complet » comme une règle, le texte dit « Certains mardis » ; titre suggéré « Soirée au choix » ou « Parfois sans repas ».
- **N5** « La table est attribuée avec le ticket » revient sur l'accueil, la carte (« la table vient avec le ticket ») et infos ; le fait est exact, une ou deux mentions suffisent. La formule de la carte peut laisser croire que le repas est compris.
- **N6** Panneau « plan » d'infos : arcs coupés net en rectangle et bas du panneau vide (`plan.png`) ; réduire la hauteur et fondre les bords.
- **N7** À 390 px : « rue / Lelièvre » coupé sous le titre d'accueil (espace insécable) ; « par e-mail ( » reste seul en fin de ligne sur la carte.
- **N8** À 961 px, « Certains mardis : spectacle… » dépasse sa colonne de 7 px (sans débordement de page).

## Ce qui est bien (à ne pas casser)
1. La scène d'accueil (rideaux, arcs, arche) avec le bouton dans le premier écran mobile.
2. La semaine et la presse en liste à lampes sur téléphone, la rampe sur grand écran.
3. La carte conforme au relevé de janvier (plats, suppléments, buffet, prix) et la tenue technique (axe 0, CLS 0).

## Hypothèses
- Prix 34 € (3 services) et 44 € (4 services) conservés malgré « 2 ou 3 services » dans le texte du client : à confirmer avec lui, comme les jours sans repas et les horaires de la FAQ.
