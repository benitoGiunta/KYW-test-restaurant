# Révision de collection · entreprise-generale-v3-d05 (26/12/2026)

Source : section « d05 » de `data/portfolio-entreprise-generale-v3/REVUE-COLLECTION.md` (deux F1 et un F2), plus le
défaut commun n° 3 (cartes d'image qui ne remplissent pas leur cadre). Détail lu dans `jury/p3/CRITIQUE.md`
(corrections 1, 2, 3 et 6). Mesures : scripts du scratchpad `entreprise-generale-v3-d05-rev/` (`cartes.mjs`,
`heros.mjs`, `deb.mjs`, `cap.mjs`), port 6368 ; journaux `.logs/entreprise-generale-v3-d05-*`.

## Arbitrages

- **Photo d'ouverture (F2 de collection) contre la consigne du cahier « photos floues jamais en grand »** : la revue
  propose `annexe-01` ou `annexe-08`. Ces deux actifs sont `nettete: floue` dans actifs.json, donc interdits en grand.
  Je garde l'intention (même chantier `annexe-bois-terrasse`, autre cadrage que d08, la règle des 2 accueils par
  chantier tient) avec la seule autre vue nette de ce chantier : **`direct-2593`** (prise verticale, 900 × 1200,
  largeur_max 700). La colonne photo est bornée à `min(60 %, 700 px)` et la hauteur du héros à 700 ÷ 0,75 = 933 px :
  elle n'est jamais peinte au-delà de sa largeur_max. À 1440, la vignette passe d'une photo paysage sur 60 % à une
  bande verticale de 700 px, bord à bord à gauche ; d08 garde annexe-05 en paysage, dans un cadre à droite avec son
  trait. Cahier mis à jour (`directions.json` : `photo_ouverture`, imagerie, ouverture) ;
  `matrice-diversite.py entreprise-generale-v3` : 0 FAIL, 1 WARN (déjà présent).
- **Images de cartes « 100 %, cover » (F1) contre la largeur_max** : à 768, la bande vide venait du plafond
  `max-width` = largeur_max (500 px pour transformation-03, 600 pour renovation-03) dans une carte empilée de 721 px.
  Étirer l'image à 721 px l'agrandirait au-delà de sa consigne. La carte passe donc en deux colonnes dès 700 px
  (photo 5/12, texte 7/12), et non plus dès 900 px. La photo remplit sa colonne (100 %, cover) et reste sous son
  plafond.
- **Étapes « photo 7/12, hauteur 70vh » (F2 du critique, repris en R8 F1)** : agrandir le cadre en `contain` laissait
  les vides. J'ai choisi un **cadre commun par séquence**, rempli en cover : format médian des vues, borné entre 4:5
  (ratio du système DESIGN.md) et 3:2. Sa largeur est plafonnée pour qu'aucune vue ne dépasse sa largeur_max. Pour
  la grange en pierre, les vues font 500 px au plus : cadre 4:5 de 500 px au plus (430 × 538 à 1366 × 768, contre
  500 × 265 peints avant). Pour le garage, garage-piscine-04 (600 px, 1,78) limite le cadre 3:2 à 506 px. Pour
  l'annexe en brique, le cadre 3:2 est borné par la colonne (≤ 58 %).

## Corrections

| # | Niveau | Correction | État | Preuve |
| --- | --- | --- | --- | --- |
| 1 | F1 design | Image des cartes à ~70 % à 768 (services toiture-facade, intérieur, rénovation ; fiche salle de bain) | **fait** | `GrandesCartes.astro` : deux colonnes dès 700 px, image `width: 100%; height: 100%; object-fit: cover`, hauteur bornée par `--c-hmax` = largeur_max ÷ format (actifs.json brut). `cartes.mjs` sur les 9 pages à cartes, à 1440, 1024, 768, 600 et 390 : à 768, la photo remplit sa colonne (300 px sur 300, hauteur 313 à 394) ; la largeur peinte reste ≤ largeur_max partout, renovation-03 compris (avant : 664 pour 600 en empilé) ; scrollWidth = largeur d'écran. Seul écart restant : à 600, transformation-03 occupe 500 px sur 559, centrée (bandes de 30 px, plafond du cahier). Capture `ap-svc-768.png`. |
| 2a | F1 design (R8) | Flèches orphelines (« → » seul sous « Rénovation et transformations ») | **fait** | `index.astro` : flèche en `::after` `display: inline` collée par une insécable (`'\00a0\2192'`), corps des noms réduit à `clamp(1.375rem, 1rem + 0.75vw, 1.75rem)`, soulignement au survol et au focus seulement. Entre 900 et 1199 px, la vignette passe au-dessus du nom (3:2), car à 900-915 px « transformations → » débordait de la page (scrollWidth 905 mesuré, puis 900). Lignes des noms à 1440 : 3, 2, 2, 2, 2, 2 (avant : 3, 3, 2, 3, 2, 2 avec flèche seule). Captures `ap-services-1440/1366/1024.png`. |
| 2b | F1 design (R8) | Vides entre les étapes (fiches pierre, garage, annexe brique) | **fait** | `[slug].astro` pose `--seq-r` et `--seq-wmax` (pierre 0,8 / 500 px ; garage 1,5 / 506 px ; annexe brique 1,5 / 1400 px). `base.css` : colonne photo = largeur du cadre, cover, pas de 30 svh au lieu de 45. Sous 900 px, photo et texte côte à côte de 640 à 899 px (plus de photo collée à gauche d'une bande vide), pile en dessous. Le `min-height: 45svh` hors media query, cause du trou entre photo et titre à 390, est retiré. Mouvement réduit à 1440 : même disposition côte à côte. Captures `ap-seq-*`. |
| 2c | F1 design (R8) | Vignettes délavées (rangée de l'accueil) | **fait** | `ChampTeinte.astro` : opacité 0,72 retirée, toutes à pleine opacité. L'active porte un cadre crème de 3 px et un relèvement de 4 px. Vignettes portées de 56 à 72 px (= `sizes`). À 1366 × 768, elles tiennent dans la fenêtre (bas ≈ 693 px). Capture `ap-champ-1366.png`. |
| 3 | F2 design (collection) | Même annexe-05 que d08 sur fond clair | **fait autrement** (voir Arbitrages) | `heros.mjs` : `direct-2593` peinte 700 px à 1440 × 900 et 1440 × 1300, 614 px à 1024 et 628 px à 900, pour un plafond de 700 ; 390 px à 390. h1 bas à 459 px (1440 × 900) et 415 px (1366 × 768). `apercu.png` recopié. |

Non traités (hors de la liste de la revue) : le mur blanc de la vignette sanitaire-04 (il est dans la photo, ce
n'est pas une marge), les autres F2 et F3 du jury p3.

## Contrôle

Rebuild par `scripts/build-site.mjs`, `elaguer-dist.sh`, puis
`controle-gabarit.mjs --json qa/controle-revision.json` : **0 FAIL**, 4 WARN page-pauvre (fiches abords 248,
annexe-bois 234, combles 224, salle de bain 234 mots, déjà connues ; aucune donnée ajoutée).
