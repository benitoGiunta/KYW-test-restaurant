# Revue raw-skills · Dumont Bouge · passe 3

Verdict : PUBLIABLE

Lecture en une ligne de l'idée du site : la vitrine de pâtisserie (étiquettes de prix devant les gâteaux, pinceau rose du logo en surligneur, aplats en diagonale).

Scores /10
- Design : 8. Surligneur et aplats tenus sur les 5 pages ; un raté de cadrage sur la photo de « La maison » au téléphone (F2-1).
- Usabilité : 8. Tableau Dagobert lisible de 320 à 1920 px, plus aucun chevauchement ni colonne hors cadre.
- Créativité : 7. Étiquettes et pinceau propres à ce commerce.
- Contenu : 8. 224 lignes de `donnees.json` retrouvées sur la carte avec leur prix (contrôle par présence du prix à proximité du nom), thés, formules et numéros sourcés.
- Technique : 9. 0 erreur console, 0 lien mort, axe 0 violation sur 25 cas, aucun débordement de page sur 90 cas.

## Mesures

Build `dist/` (postérieur à `src/` et `public/`), serveur local. Preuves dans `/home/user/KYW-test-restaurant/.shots-dumont-bouge-raw-skills-revue3/`.

- 5 pages (accueil, carte, maison, infos, `404.html` du site) x 18 largeurs de 320 à 1920, tous les `<details>` ouverts : 0 erreur console ou requête en échec, `scrollWidth` égal à la fenêtre, un seul `h1`, noindex et mention partout.
- axe à 320, 390, 768, 1024, 1440 sur les 5 pages : 0 violation.
- 99 URL relevées (liens, images, `srcset`) : 0 lien interne mort.
- `verifier-livraison.mjs` : R19 complet, polices 42 Ko.
- LCP et CLS non remesurés ici : QA-revue3 donne LCP mobile 1,56 s (accueil), 1,12 s (carte), CLS 0.
- QA-revue3 signale un `color-contrast` sur « 404 » : c'est la réponse brute de `serve.mjs` (404 racine, hors de ce site) ; `dumont-bouge/raw-skills/404.html` a 0 violation.
- QA-revue3 signale l'absence de `robots.txt` et de sitemap : les deux fichiers sont présents dans `dist/` (faux positif connu).
- `maison/` et `infos/`, non capturées par le QA : captures pleine page faites à 390 et 1440 et relues.

## Vérification des corrections de REVISION-2

| Id | État | Constat |
|---|---|---|
| F1-A étiquettes Dagobert chevauchées | corrigé | 3 colonnes sur deux rangs de 320 à 480 px, 0 cellule débordante (`dagobert-320-390-600.png` : « 1/3 baguette », « 1/2 baguette », « 3/4 baguette » séparées) |
| F2-A tableau tronqué 768-860, axe sérieuse | corrigé | largeur utile égale à la largeur du tableau aux 18 largeurs (451/451 à 768, 533/533 à 860) ; 3 colonnes à 768-800, 5 à 820-900, vrai tableau dès 960 ; axe 768 : 0 (`dagobert-768-1024.png`) |

Aucune régression trouvée sur la mise en page en tableau ni sur les corrections de REVISION-1 visibles dans les captures.

## Findings

### F0
Aucun.

### F1
Aucun.

### F2
**F2-1. « La maison » au téléphone : la photo d'ouverture n'atteint pas le bord droit** (`src/styles/site.css:206`)
- Preuve : `maison-390-haut.png` : bande sombre à droite de la photo, collée à gauche. Mesure : 40 px manquants à 320 et 390, 48 px à 600, 61 px à 767 (image 350 px pour une fenêtre de 390).
- Cause : `margin-inline` négatif avec une largeur restée à 100 % du conteneur.
- Correction : ajouter `width: calc(100% + 2 * var(--gouttiere)); max-width: none;` à `.ouverture-maison__photo` sous la même requête, puis vérifier à 320, 390 et 767. Défaut antérieur à la révision 2, non relevé aux passes 1 et 2.

### F3 (non bloquants)
- **F3-1** Typographie : 3 lignes de la carte avec tiret cadratin, apostrophes droites sur les 5 pages (15 lignes sur la carte), « 400gr », « 600gr », « 800gr » (13 occurrences).
- **F3-2** En-tête mobile collant de plus de 100 px, ligne sous le logo illisible ; les titres transparaissent légèrement derrière (fond à 96 %, `dagobert-320-390-600.png`).
- **F3-3** Plan dessiné : rues transversales non sourcées, plan non dit schématique (`infos/`).
- **F3-4** Carte à 390 px : compte et chevron renvoyés à la ligne sur les titres longs (« Pâtisseries individuelles », « Boissons rafraîchissantes », « Composez votre coupe de glace »).
- **F3-5** Lien « Toute la carte du tea-room » de 23 px de haut.
- **F3-6** `og.png` de 1,07 Mo.
- **F3-7** Meta description de la carte : « avec les prix (224 lignes) » est du vocabulaire interne visible dans les résultats de recherche (`src/pages/carte.astro:20`) ; retirer la parenthèse.
- **F3-8** « La maison » : numéros 01, 02, 03 décoratifs au-dessus de trois faits sans ordre (`.geste__num`).

## À trancher avec le client (non compté)
- Formule Dumont : le site et `donnees.json` donnent 13,80 € (« à confirmer ») ; `dossier.md:10` écrit « 13,50 € corrigé ».
- Formules : le site suit `site-actuel/dumont1958/` (« 2 sandwichs ou 2 pistolets », boisson « chaude ou froide ») ; `donnees.json` écrit « 2 croissants ou 2 pistolets » et « boisson chaude ».
- Marque à porter (Dumont Bouge ou Dumont 1958), déjà signalé en passe 1.

## Ce qui est bien
1. La mise en lignes du tableau par requête de conteneur : nette à toutes les largeurs.
2. Le surligneur en fond de fragment, sur une et deux lignes.
3. Robustesse : aucune violation axe, aucune erreur console, aucun débordement de page.
