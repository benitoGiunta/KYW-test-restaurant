# Revue portfolio · Gecko Thai Kitchen · passe 3

Verdict : A_CORRIGER

Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : une affiche de traiteur thaï en aplats orange, jaune et vert, titres géants, cartes de plats à ombre dure et une boîte de Pad Thai « en cinq couches » qui s'empile au défilement.

## Périmètre et méthode

- Base : `dist/gecko-thai/portfolio/` (20:14) identique à `sites/gecko-thai-portfolio/dist` (`diff -rq` vide), aucun fichier de `src/` ni de `public/` plus récent que le dist ; QA-revue3 (20:22) postérieure, donc réutilisée (planches accueil et carte lues : `.shots-gecko-thai-portfolio-revue3/home/planche.png`, `gecko-thai-item/planche.png`). Le QA ne couvre que 3 pages sur 6 (accueil, carte, 404 brute) ; sa violation axe sur la 404 vient du repli du serveur de test, la vraie `404.html` est à 0 violation (mesure ci-dessous). Ses « pas de robots.txt / sitemap » sont faux : présents dans `dist/gecko-thai/portfolio/`.
- Mesures propres : script Playwright + axe-core (`node_modules`), 6 pages (dont la vraie `404.html`) x 8 largeurs (1920, 1440, 1280, 1100, 1024, 768, 390, 320), défilement par pas de 300 px, `getBoundingClientRect` de tous les éléments de `main`, `Range` de chaque nœud texte des cartes contre leur carte, mots de titres coupés, console, `h1`, `noindex`, mention, nombre de `<footer>`, axe complet à 1440, 1024, 390 et 320. Puis trois scripts ciblés (colonnes de `.etapes`, `.adresses`, en-tête, de 1100 à 701 px) et captures `g3-etapes-768.png`, `g3-adr-768.png`, `g3-massaman-1024.png` dans le scratchpad. Serveurs internes aux scripts, arrêtés en fin de script (aucun PID restant).
- Textes : extraction du `dist` sur les 6 pages : 0 tiret cadratin, 1 `h1`, `lang="fr"`, `noindex`, JSON-LD, mention « Maquette KYW » et `kyw-signature` présents ; contenu inchangé depuis la passe 2 (aucun `T-faux` ni `T-invente` relevé alors, `src` non modifié hors CSS).

## Vérification de la correction annoncée (REVISION-2)

| id | verdict | preuve |
|---|---|---|
| F1-1 grille `.bento` débordante 1000-1300 px | confirmé | `.bento__carte` : 0 élément hors fenêtre et 0 texte dépassant sa carte à 1920, 1440, 1280, 1100, 1024 (accueil 6 cartes, `/carte/` 45 cartes) ; `scrollWidth` = fenêtre partout. Capture `g3-massaman-1024.png` : cartes n° 51 à 56 entières, prix « 8,50 € » complets. À 768 : 0 carte hors fenêtre, 0 texte dépassant (les éléments « hors » listés à 768 sont d'autres blocs, voir F1-1 ci-dessous). Effet de bord : voir F2-1 |
| Build / base | confirmé | 6 pages, `dist` à jour, 0 erreur console et 0 requête en échec sur 48 cas (6 pages x 8 largeurs) |
| Axe | confirmé | 0 violation sur les 6 pages (dont `404.html` réelle) à 1440, 1024, 390 et 320 |

Les corrections de la passe 1 tiennent toujours (formats `/a-emporter/`, horaires en 4 colonnes, `h1` de `/commander/` sur une ligne, un seul `<footer>`).

## Findings

### F1 (majeurs)

**F1-1 · En-tête : la navigation sort de la fenêtre entre 741 et 1016 px (liens « À emporter » et « Commander » coupés).**
- Preuve : `.nav a` mesurés, `right` maximal = 1017 px dès que la fenêtre est plus étroite que 1017 : fenêtre 960 → 1017, 900 → 1017, 820 → 1017, 768 → 1017 (liens `A 711-792`, `A 792-897`, `nav__cta 897-1017` pour 768). Le burger n'apparaît qu'à partir de 740 px. Capture `g3-etapes-768.png` : l'en-tête montre « LA CARTE », « LA MAISO… » et s'arrête, le bouton Commander est invisible ; sur 6 pages à 768 (toutes), `scrollWidth` reste égal à la fenêtre car `.affiche` est en `overflow-x: clip`. Seul le bureau (≥ 1017) et le mobile (≤ 740) sont corrects ; une tablette portrait (768, 810, 820) ne peut pas atteindre « Commander » ni « À emporter » depuis l'en-tête.
- Correction : passer au burger jusqu'à 1100 px (`max-width: 1100px` à la place du seuil actuel de 740) ou réduire espacements et taille de la nav (`.nav` ne doit pas dépasser `100vw - 2 x gouttière - logo - statut`) ; re-mesurer `right` de `.nav a` à 1100, 1024, 960, 900, 820, 768, 741 et 740.

**F1-2 · Accueil et `/a-emporter/` (« En trois gestes ») et `/commander/` (« Deux adresses ») : la colonne de droite est coupée entre ~770 et ~860 px.**
- Preuve : `.etapes ol` (Grez-Doiceau) mesuré `right` = 841 à 768, 850 à 800, 856 à 820, 867 à 860 pour une fenêtre égale (donc coupé jusqu'à ~870 px), 878 à 900 (entier). Capture `g3-etapes-768.png` : « CHOISISSEZ » et « COMMANDE… » coupés au bord, texte « avec ri… » tronqué, ombre des cartes absente. `/commander/` à 768 : `.adresse` n° 2 de 388 à 793 px (fenêtre 768) ; capture `g3-adr-768.png` : carte Grez-Doiceau coupée à droite (« Itinéraire » collé au bord, bord et ombre rognés). À 740 et moins : une colonne, correct.
- Cause probable : `.etapes` et `.adresses` en deux colonnes `1fr` (`repeat(2, 1fr)` ou équivalent sans `minmax(0, 1fr)`), le contenu minimal (titres `Choisissez`, `Commandez` en capitales 125 % de largeur) dépasse la colonne : même défaut que `.formules`, `.horaires` et `.bento` corrigés aux passes 1 et 2, sur deux composants non traités.
- Correction : `grid-template-columns: repeat(2, minmax(0, 1fr))` sur `.etapes` et `.adresses` ; borner les titres de carte (`font-size: min(var(--t-l), 9cqi)` avec `container-type: inline-size`, ou `overflow-wrap: anywhere` avec mesure de contrôle) ; basculer en une colonne jusqu'à 900 px si les deux colonnes ne tiennent pas. Re-mesurer `right` de chaque élément de `main` à 1100, 1024, 900, 860, 820, 768, 741 et 390, et pas seulement `.bento`.

### F2 (mineurs)

**F2-1 · `/carte/` à 1024 px : le titre « KENG MASSAMAN » (n° 51) est coupé en milieu de mot (« MASSAMA / N »).**
- Preuve : `Range.getClientRects()` du mot = 2 rectangles à 1024 (1 à 1100 et au-delà) ; capture `g3-massaman-1024.png` : « KEN G / MASSAMA / N ». Conséquence de `overflow-wrap: anywhere` ajouté sur `.bento__carte` (REVISION-2) avec un titre à 125 % de largeur.
- Correction : réduire la taille du titre dans la carte (`font-size: min(var(--t-l), 8cqi)`) ou passer à 2 colonnes jusqu'à 1100 px ; retirer `anywhere` sur `h3` (le garder sur le prix seulement).

**F2-2 · 320 px : le burger et la boîte « En trois gestes » dépassent la fenêtre.**
- Preuve : à 320, `.header__burger` en `298-346` (fenêtre 320) sur les 6 pages, donc le bouton Menu est coupé ; `.etapes ol` li en `24-362`, texte hors fenêtre (7 rectangles de texte à `right` > 320) sur l'accueil, `/a-emporter/`. À 360 : burger entier (298-346), étapes `24-363` pour 360, soit 3 px hors fenêtre. 390 : correct.
- Correction : gouttière et largeur de burger en fonction de `100vw` (`margin-left: auto` plutôt qu'une position fixe), colonne des étapes en `minmax(0, 1fr)`.

### F3 (finitions, non traités depuis la passe 2)

- **F3-1** Accueil : 15 nœuds `color-contrast` transitoires (1,6 à 1,7 : 1) dans `li[data-empile-item]` avant révélation, constatés en passe 2 ; mon axe après défilement complet est à 0, mais l'axe du QA (45 points « à revoir » sur l'accueil) les recompte.
- **F3-2** `/carte/` : bloc de prix répété 3 fois pour les soupes n° 11, 12, 13 (WARN d'audit 3x) ; appliquer le bloc « Prix selon l'accompagnement ».
- **F3-3** Orthographe : `boeuf` 9 occurrences sur `/carte/`, 7 sur l'accueil, 1 sur `/a-emporter/` (« bœuf ») ; apostrophes droites « Aujourd'hui » 14 occurrences sur l'accueil et 14 sur `/commander/` ; « directement au comptoir » (accueil et `/a-emporter/`) non prouvé par le dossier (« sur place »).
- **F3-4** Accueil : 3 balises `<title>` dans le HTML (1 de page + 2 `<svg><title>`), sans effet sur l'onglet.
- **F3-5** Faux positifs à ignorer : robots/sitemap du QA, `sw:La maison` (h2 `sr-only` de 1 x 1 px), « Grez-Doiceau » coupé au tiret (retour à la ligne normal), éléments de nav « hors fenêtre » à 768 quand le menu est le burger (≤ 740).

## Ce qui est bien (à ne pas casser)

1. La grille `.bento` tient maintenant de 1920 à 390 : 51 cartes mesurées à 8 largeurs, 0 texte hors carte, prix lisibles.
2. Technique propre : 0 erreur console, 0 requête en échec, 0 violation axe sur 6 pages x 4 largeurs, 1 `h1`, `noindex`, mention maquette et un seul `<footer>` partout.
3. Contenu exact et propre au restaurant (adresses, horaires, « voir sur place » plutôt qu'un prix inventé), identité visuelle tenue.

## Scores /10

- Design 8 : identité forte ; les composants à deux colonnes cassent entre 740 et 1016 px.
- Usabilité 6,5 : sur tablette portrait, le CTA « Commander » de l'en-tête est inaccessible et les deux adresses ou étapes sont coupées.
- Créativité 7,5 : boîte « cinq couches », bandeau d'état, étiquette « aujourd'hui ».
- Contenu 8 : exact, sans filler ; reste les F3 d'orthographe.
- Technique 7 : le `1fr` non borné a été corrigé pour `.bento` mais pas pour `.etapes`, `.adresses` ni l'en-tête ; `overflow-x: clip` masque le tout.

## Décompte

F0 : 0 · F1 : 2 · F2 : 2 · F3 : 4 (hors faux positifs)

`PUBLIABLE` exige 0 débordement : F1-1 et F1-2 sont des débordements masqués par `overflow-x: clip` sur `.affiche`. Corriger l'en-tête et les deux grilles, puis balayer toutes les pages à 8 largeurs (1100 à 741 px comprises) avant de republier.
