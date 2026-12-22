# Révision 2 : entreprise-generale-d15-maison-par-maison (Maison par maison)

Entrée : `JURY-2.md` (7,4 critique, A_REVISER, 0 F0, 0 F1, 6 F2, 3 F3). Tout est fait **dans le système** de la
direction (kraft, papier, encre, Boska / Synonym, bleu de Prusse, verbe « feuilleter ») : on renforce l'idée « revue »
(couverture, nom de la revue, numéros), sans nouvel effet.

Preuves : captures `/tmp/claude-0/s/467410499116/scratchpad/rev2/out/` (1440 × 900 et 390 × 844), planches
`…/rev2/p1.png` (accueil, archive, triptyque, survol), `…/rev2/p2.png` (mobile, survol N° 08), `…/rev2/p3.png`
(rangée de l'accueil, fiche) ; mesures Playwright dans `.logs/d15-rev2-verif.log` (script `…/rev2/verif.mjs`, serveur
port 4532 arrêté en fin de script, 0 erreur console). Build : `.logs/d15-rev2-build.log` (exit 0, 13 pages).

| # | Correction | État | Ce qui a été fait | Preuve |
|---|---|---|---|---|
| 1 | F2 design : l'accueil n'est pas une couverture | **fait** | Nom de la revue « Maison par maison » en Boska 400 sur toute la largeur de la grille (taille calculée pour remplir 84rem : `--plaque` = largeur / 7,08, 190 px à 1440, 48 px à 390), ligne « N° 03 · À la une » / « Les réalisations, une maison par numéro » entre deux filets encre ; dessous, titre en regard de la photo à la une 4:5, dimensionnée pour tenir entière dans la fenêtre. La ligne grise de 13 px et le vide de 300 px disparaissent. | `verif.log` `plaque` : texte 40 → 1389 px pour une grille 48 → 1392 ; photo 429 × 537, bas à 893 px (< 900) ; `m-home` : 14 → 373 px, `debord: false`. `home-d1.png`, `m-home.png`. |
| 2 | F2 design : lumière des photos | **fait** | Étalonnage commun posé sur toutes les photos (`.cadre img`, `.couverture__cadre img`) : `--etalonnage: saturate(0.8) sepia(0.08) contrast(0.93) brightness(1.03)` (saturation −20 %, léger réchauffement, noirs relevés), token dans `tokens.css`. Fait en CSS plutôt qu'à l'import : même rendu, réversible, sans toucher aux copies ni aux teintes calculées. | `verif.log` `plaque.filtre` ; `p1.png` (ciels et briques adoucis). |
| 3 | F2 créativité : l'archive n'est pas une pile de couvertures | **fait** | `Couverture revue` : carte papier 4:5 constante, en tête « Maison par maison » en italique et grand numéro (« 03 », Boska, unités `cqi`), filet encre, photo, puis « N° 03 · type » et titre au pied, sur la couverture. La carte N° 08 « à écrire » prend la même forme : couverture vide à bord tireté, « Votre maison », « Parler de votre projet ». Appliqué aussi à la rangée « Tous les numéros » de l'accueil. Le feuilleter suit toujours la photo cliquée. | `cartes` : 8 × 312 × 389 (4:5) ; `vtSommaire` : `sens: feuillete`, `feuille-photo` et `feuille-titre` posés à l'arrivée ; `numeros-d1.png`, `hover-08.png`, `home-rangee.png`. |
| 4 | F2 design : fin d'article trop longue | **fait** | Section « Autres numéros » supprimée de l'article (le sommaire la remplace) ; lien « Tous les numéros » ajouté à côté de « Parler d'un projet comparable » dans la fiche (hors de la zone de page tournée) ; couverture du numéro suivant ramenée de 5 à 4 colonnes. | `autres: false` sur les articles ; fin après le texte : 1 465 px (N° 04, sans planches) à 2 052 px (N° 03, planches comprises), contre ~2 400 px. |
| 5 | F2 design : marges de l'étalon, deuxième rangée dans le triptyque | **fait** | ≥ 1024 px : triptyque limité à 72rem et centré (144 px de marge à 1440) sur l'accueil et l'article ; les photos au-delà de trois sortent du triptyque en « planches » pleine largeur (3:2) sous lui, après un grand vide. | `triptyqueHome 144`, `triptyqueL 144 / R 1296`, `planches 1344` (N° 03) ; `home-d2.png`. |
| 6 | F2 usabilité : survol des cartes générique, N° 08 sans réaction | **fait** | Toutes les couvertures liées : un filet se trace sous le titre (0 → 100 %, `box-decoration-break: clone`), le numéro (ligne et grand numéro) passe de la sourdine à l'encre, la photo avance toujours de 4 %. N° 08 : fond kraft → papier, bord encre → bleu, filet sous « Parler de votre projet ». Durées coupées en reduced motion. | `hoverTitre` 0px → 100% ; `hoverNo` rgb(90,81,72) → rgb(27,34,41) ; `hover08` transparent → rgb(243,238,228) ; `hover08Titre` 0px → 100%. `hover-carte.png`, `hover-08.png`. |
| 7 | F3 technique : transition seulement d'un numéro à l'autre | **non fait** | Pas une ligne : étendre la page tournée aux autres liens change la logique de sens de `motion/setup.ts`. Un fondu court existe déjà sur toutes les navigations (`tournee.css` l. 12-13 : 0,18 s / 0,32 s) et en reduced motion ; les images `d-90` du jury sont prises à 300 ms puis 700 ms du clic, après la fin de ce fondu. | `tournee.css` ; `shoot.mjs` l. 511-516. |
| 8 | F3 contenu : titre et chapeau « À la une » non marqués | **fait** | « Titre et chapeau : exemples rédigés d'après les photos, à confirmer par l'entreprise. » sous le chapeau de l'accueil. | `grep` sur `dist/…/index.html`. |
| 9 | F3 contenu : articles très courts | **fait** | Ligne « Ce que montrent les photos » dans la fiche, faite des sujets des photos du numéro (aucune donnée inventée). | `fiche` : Type de travaux, Services mobilisés, Ce que montrent les photos, Réalisé par ; `p3.png`. |

## À surveiller par le jury suivant
- La photo à la une est plus petite (429 × 537 à 1440 × 900) : c'est le prix d'une couverture entière dans la fenêtre.
  Si le jury la juge trop petite, réduire le diviseur de `--plaque` n'est pas la voie (le nom ne remplirait plus la
  grille) : laisser la photo dépasser la fenêtre de ~10 %.
- Les titres des couvertures de la rangée de l'accueil (7 colonnes, 170 px) sont à 14 px minimum : à vérifier à 1280.
- La ligne « Ce que montrent les photos » reprend les légendes : longue sur les numéros à cinq photos.
