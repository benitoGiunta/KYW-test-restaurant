# Revue raw-skills · Les Terrasses du Prince · passe 1

Verdict : BLOQUANT

Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : la salle est un mur tapissé de fleurs, découpé en lés verticaux qui structurent le héros, les bordures de section, la frise historique, le pied et la 404.

Preuves : planches de `.shots-terrasses-du-prince-raw-skills-revue1/` (accueil, carte), puis scripts ciblés sur les 5 pages à 1440, 768, 390 et 360 px (axe complet, console, requêtes, liens, débordement) et captures de `maison`, `infos`, `404.html`, absentes du QA. La « 404 » du QA est la réponse brute de `serve.mjs` : son contraste 4,36:1 ne concerne pas la 404 du site, qui ne le reproduit pas.

Mesures : 0 erreur console, 0 requête en échec sur le site, liens internes en 200, 0 débordement de page, 0 violation axe critique, mention, logo, `noindex` et un seul `h1` sur les 5 pages. Liens externes non testés.

## Scores /10

- Design : 6. Le parti pris du papier peint est fort et propre au lieu, mais la section « produits d'ici » est cassée à toutes les largeurs et les raccords du motif se voient.
- Usabilité : 5. Aucune navigation sous 768 px dans l'en-tête, et l'index de la carte mène à des rubriques fermées.
- Créativité : 7. Lés, frise en escalier et 404 « pan de mur » sortent du gabarit courant.
- Contenu : 5. Carte et avis fidèles au dossier, mais une citation de presse est attribuée à un média qui n'est pas prouvé l'avoir écrite.
- Technique : 7. LCP mobile 1,7 s, CLS 0, JSON-LD présent ; une violation axe sérieuse et un défaut de grille systémique.

## Findings

### F0 bloquant

**R1 · F0 · Citation de presse attribuée à deux médias, prouvée pour un seul**
`src/pages/maison.astro:47`. « Cuisine rigoureuse, accessible et conviviale » est affichée en très grand, avec pour sources « DH Gourmandiz, 26 mars 2022 » puis « Paris Match Belgique, 5 mai 2022 » (capture maison 1440). Dans `donnees.json`, ces mots sont le titre de Paris Match seul ; l'article de la DH s'intitule « un rendez-vous royal à Gembloux ». `positionnement` dit seulement « presse 2022 ».
Correction : attribuer la citation à Paris Match Belgique seul ; lister la DH à part, sans guillemets, avec son vrai titre.

### F1 majeur

**R2 · F1 · Pas de navigation dans l'en-tête sous 768 px**
`src/styles/global.css:220` : `.entete__nav { display: none; }`, sans menu de remplacement. À 390 et 360 px, l'en-tête ne contient que le logo et « Réserver », sur les 5 pages (`m-01-hero.png`). « La carte », « La maison » et « Venir » ne sont atteignables que par le pied ou par des liens dans le texte. Sur `maison` à 390 px, le pied commence après environ 3 400 px de défilement.
Correction : menu mobile (bouton « Menu » avec `aria-expanded`, ou seconde ligne de trois liens dans l'en-tête), avec au minimum l'accès direct à la carte.

**R3 · F1 · Section « En cuisine comme en salle » : grille cassée à toutes les largeurs**
`src/styles/global.css:6` (`picture { display: contents }`), `154`, `207`, `251`. Les `<source>` deviennent des cellules de grille (`display: block` calculé). La colonne 1 reste vide et les deux photos s'empilent, collées, dans la colonne 2. Mesuré : à 1440 px, les deux images sont à x = 454 (colonne de 380 px vide à gauche) ; à 768 px, à x = 461 ; à 390 px, deux vignettes de 134 px à x = 236 avec 200 px de vide à gauche.
Correction : `picture source { display: none; }` au niveau global, puis vérifier les deux photos côte à côte aux trois largeurs.

**R4 · F1 · Index de la carte : un clic sur une rubrique n'ouvre pas la rubrique**
`src/pages/carte.astro:41-53`. Seules « Pour débuter » et « Plats de brasserie » sont ouvertes. Un clic sur « Desserts » défile jusqu'à un titre fermé (`details.open === false`, capture 1440 après clic) : aucun plat n'apparaît, il faut un second clic.
Correction : au clic sur l'index et au chargement avec une ancre (`hashchange`), passer le `<details>` ciblé à `open = true` avant de défiler.

### F2 mineur

**R5 · F2 · Carrousel de signatures inaccessible au clavier (axe sérieux)**
`src/pages/index.astro:42`, `global.css:204` et `228`. `scrollable-region-focusable` à 768, 390 et 360 px : `ol.accroche__les` fait 1 308 px pour 350 px visibles, sans `tabindex` ni élément focalisable. Trois ou quatre plats sont hors écran au clavier, et seul un bord de carte signale le défilement (`m-02-scroll.png`).
Correction : `tabindex="0"` et `aria-label` sur la liste, ou empiler les cinq cartes sous 768 px.

**R6 · F2 · Plan stylisé dont l'orientation n'est pas prouvée**
`src/pages/infos.astro:47-54`. Le SVG place « Centre de Gembloux » en haut à droite (soit nord-est sans flèche du nord). D'après les coordonnées du dossier (50,5566 ; 4,7031), le centre-ville est plutôt au nord-ouest. Le tracé de la route est inventé.
Correction : retirer « Centre de Gembloux » et l'orientation, ou dessiner d'après OpenStreetMap avec le bon sens.

**R7 · F2 · Faits de 2022 écrits au présent**
`src/pages/maison.astro:13` et `15`. « tiennent déjà Les Terrasses de l'Écluse » et « Pierre Résimont […] signe la carte, avec Jonas Tasseroul en cuisine ». `donnees.json` marque les deux chefs « à confirmer pour 2026 ».
Correction : passer au passé (« a signé la carte », « tenaient déjà »).

**R8 · F2 · Affirmation sur la salle non prouvée**
`src/pages/index.astro:70`. « Le papier peint sombre court sur tous les murs » : la salle a des fenêtres et un casier à vins (`infos`, photos de salle). Même idée dans le titre « d'un bout à l'autre de la salle ».
Correction : « Le papier peint sombre habille la salle ».

**R9 · F2 · Raccords visibles du papier peint répété**
`src/styles/global.css:30` (`background-size: 100% auto; repeat-y`). La coupure nette du motif se voit dans la bande gauche du héros mobile (`m-01-hero.png`, vers la mi-hauteur) et en haut du mur de la 404 à 1440 px (bande sombre au-dessus de y = 115).
Correction : image assez haute pour le plus grand cadre (`cover`), ou tuile raccordable.

### F3 finition

- **R10** · « La DH puis Paris Match Belgique passent à table » (`maison.astro:16`) : l'expression signifie aussi « avouent ». Écrire « s'attablent ».
- **R11** · « Posée lé après lé » (`maison.astro:32`) ne dit pas que c'est l'histoire de la maison. Titre plus clair attendu.
- **R12** · « La carte nomme ses fournisseurs et ses voisins », sous « En cuisine comme en salle, des produits d'ici » (`maison.astro:60-61`) : « en salle » n'a pas de sens pour des produits, et la carte nomme surtout des produits et des marques.
- **R13** · Apostrophes droites et courbes mêlées : « L'histoire de la maison », « d'oiseaux », « qu'en disent », « l'accueil » à côté de « j’adore » et « n’existe ».
- **R14** · Médaillon « T » du client visible au milieu de la photo 03 (`infos`, « Les nouvelles de la salle ») et sur le verre du héros ; `photos/index.json` demandait de cadrer en conséquence.
- **R15** · Héros mobile : le surtitre passe à la ligne après le « · » ; le nom est centré alors que surtitre, adresse et bouton sont alignés à gauche.
- **R16** · Cartes de signatures à 1440 px : colonnes étroites, « Boulets à la liégeoise « maison » à la Bertinchamps brune » sur 5 lignes environ (`d-02-scroll.png`).
- **R17** · Téléphone, e-mail et « l'accueil » : zones tactiles de 23 px de haut (24 attendus).
- **R18** · `landmark-no-duplicate-contentinfo` (axe modéré) sur les 5 pages : `.pied` et le pied KYW sont deux `contentinfo`.
- **R19** · Le tableau des horaires donne les 7 jours comme certains, alors que `horaires_note` laisse les autres fermetures « à confirmer ».

## Ce qui est bien (à ne pas casser)

1. Le papier peint réel du lieu sert de système (héros, raccords en escalier, pied, 404) : le site ne peut pas être confondu avec un autre.
2. La carte est lisible et utile : prix alignés, recherche qui ouvre les bonnes rubriques et dit « Rien de ce nom à la carte. », pas de PDF.
3. Venir et réserver est direct : Tablebooker réel, numéro en grand, tableau d'horaires avec le samedi midi fermé mis en évidence, avis repris fidèlement avec leur date.
