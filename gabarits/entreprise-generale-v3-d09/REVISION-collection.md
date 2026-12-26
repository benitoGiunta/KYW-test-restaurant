# Révision finale de `entreprise-generale-v3-d09` (revue de collection, 26/12/2026)

Source : section « d09 » de `data/portfolio-entreprise-generale-v3/REVUE-COLLECTION.md` et défaut commun n° 3
(fiches réalisation mal finies : image qui ne remplit pas son cadre, galerie secondaire disparate).

## Arbitrages

- **F1 technique, photo de tête** : la revue propose « `object-fit: cover` ou source plus grande ». L'image était
  déjà en `cover`. Le vrai défaut était le **cadre** : sous 900 px, sa largeur était bornée par `largeur_max`
  (500 px pour la pierre, 480 pour les combles, 700 pour la salle de bain) et collée à gauche, ce qui laissait une
  bande aubergine à droite (268 px à 768 pour la pierre). Il n'y a pas de source plus grande : les recadrages font
  677 × 1022 (pierre) et 900 × 1022 (salle de bain). Le cahier interdit d'afficher une photo au-delà de sa
  `largeur_max`, donc pas d'agrandissement : de 600 à 899 px, la photo passe **à côté du volet** (même diptyque
  qu'en grand écran) et remplit sa colonne ; sous 600 px, sa boîte est centrée.
- Cause trouvée en chemin : le chargeur du socle ne garde pas `hauteur_source`. Tous les ratios valaient donc 1,5
  et les têtes en portrait (pierre, salle de bain) étaient rognées dans une boîte en paysage (500 × 333). Le ratio
  réel se lit maintenant dans `actifs.json` (`ratioPhoto` dans `src/data/gabarit.ts`).
- **F1 design, galerie** : vues floues des combles (`galerie--petite`), jamais au-delà de leur `largeur_max`. Deux
  d'entre elles plafonnent à 200 px, donc toutes les cases font la plus petite `largeur_max` de la série (200 px),
  au carré. Une grille à ratio unique ne permet pas de montrer une vue en plus grand que les autres.

## Corrections

| # | Niveau | Correction | État | Preuve |
|---|---|---|---|---|
| 1 | F1 technique | Photo de tête qui remplit son cadre (pierre, combles, salle de bain à 768) | fait | ci-dessous |
| 2 | F1 design | « Sous d'autres angles » : grille à ratio unique, sans escalier | fait | ci-dessous |
| 3 | F2 contenu | `apercu.png` régénéré | fait | `find src -newer apercu.png` vide |

### 1. Photo de tête

- `src/pages/realisations/[slug].astro` : `rTete = ratioPhoto(premiere)`, `--r` sur le diptyque, classe
  `diptyque--etroite` quand `largeur_max` < 900, `sizes` avec `(min-width: 600px) min(lmax, 46vw)`.
- `src/styles/base.css` : en 600-899, grille `min(46 %, lmax) | 1fr` et photo haute de `min(46vw / r, 75svh, hmax)` ;
  sous 900, `margin-inline: auto` ; en grand écran, la vignette floue n'a plus de marge à gauche ni de bandes au-dessus
  et au-dessous (elle remplit sa colonne de 480 px au plus).
- Mesures (`qa/revision-collection/mesures-avant.txt` et `mesures-apres.txt`). La boîte de l'image couvre
  toujours la boîte de la photo. La « bande » est la largeur de diptyque que ni la photo ni le volet n'occupent
  sur la même rangée :

| Fiche | Largeur | Avant (boîte photo, bande vide) | Après |
|---|---|---|---|
| pierre | 768 | 500 × 333, bande de 268 px | 353 × 534 à côté du volet, 0 (+ charnière de 2 px) |
| combles | 768 | 480 × 320, bande de 288 px | 353 × 297 à côté du volet, 0 |
| salle de bain | 768 | 700 × 348, bande de 68 px | 353 × 401 à côté du volet, 0 |
| pierre | 1440 | 500 × 333 (portrait rogné en paysage) | 500 × 576 (ratio réel) |
| combles | 1440 | 444 × 320, avec marge et bandes | 480 × 269, colonne pleine |
| salle de bain | 1440 | 700 × 467 | 700 × 576 |
| toutes | 390 | 390 de large | 390 de large (inchangé) |

  Les six autres fiches (photos à `largeur_max` ≥ 1200) ne changent pas : 840 × 576 à 1440, 768 de large à 768.
  `scrollWidth` est égal à la largeur d'écran partout. Planches : `qa/revision-collection/planche-avant.png` et
  `planche-apres.png`.

### 2. Galerie « Sous d'autres angles » / « La pièce sous plusieurs angles »

- Une seule grille, un seul ratio : 4:3 (carré en petit format). Plus de première vue en 16:9 sur toute la
  largeur, ni de vue seule en 21:9. Les colonnes valent `--cols` dès 560 px. L'image a `height: auto` et la
  légende remplit le reste de la case : avant, une légende plus longue changeait la hauteur des images d'une
  même rangée (424 × 318 contre 424 × 348). En petit format, la grille est `repeat(auto-fill, var(--case))`, avec
  `--case` égale à la plus petite `largeur_max` de la série. Le `sizes` suit la colonne réelle.
- Mesures après (largeur × hauteur de l'image, même y, même bas de case sur chaque rangée) :
  - combles : avant 399 × 300 + 200 × 150 + 200 × 150, en escalier ; après 3 × 200 × 200 à 1440, 1366 et 768,
    empilées à 390 ;
  - abords et terrasses : 3 × 424 × 318 à 1440 (avant : 318, 348, 348), 3 × 238 × 178 à 768 (avant : une vue
    pleine largeur en 16:9 puis deux en 4:3), 353 × 265 à 390 ;
  - salle de bain : 2 × 637 × 478 à 1440, 2 × 358 × 268 à 768.

### 3. Aperçu

`scripts/capture-gabarit.mjs … --out qa/apercu --pages accueil`, puis copie de `accueil/1440-normal-p0.jpg` en
`apercu.png` (1440 × 900). Le haut de l'accueil est inchangé (aucune source de l'accueil touchée).

## Contrôle

Rebuild par `scripts/build-site.mjs`, puis élagage. `controle-gabarit` sur 20 pages : **0 FAIL**, 23 WARN
(page-pauvre 15, cliche-metier 8 ; même nombre qu'avant la révision, aucun WARN image-surdimensionnee).
Fichier : `qa/controle-revision.json`.
