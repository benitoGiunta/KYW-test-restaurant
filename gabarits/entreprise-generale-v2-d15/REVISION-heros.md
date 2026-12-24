# REVISION-heros · entreprise-generale-v2-d15 (planche des heros, tour 1, 24/12/2026)

Entrée : `data/portfolio-entreprise-generale-v2/heros/tour-1/HEROS.md`, paire **d12 / d15**, bouge **d15** : même
chantier (maison brique à baie cintrée) et même motif d'arche cadrée au centre ; les deux avaient dérivé de « photo
pleine » (matrice) vers « photo cadrée », et la collection comptait 4 premiers écrans en photo cadrée (> 3).

## Correction : neuf-04 en photo pleine sur le premier écran — FAIT

- Matrice : **inchangée** (`type_heros: photo_pleine`, `fond_percu: sombre`, accent 205°, neuf-04, chantier
  maison-brique-baie-cintree, sujet chantier). Le rendu rejoint ce que la matrice promettait. Seuls deux textes du
  cahier d15 ont été remis d'accord dans `directions.json` (`concept.signature`, `mobile_390`) ;
  `matrice-diversite.py entreprise-generale-v2` : **0 FAIL**, 1 WARN (inchangé, hors d15).
- Bureau (`src/pages/index.astro`, `src/styles/coupe.css`, bloc « Ouverture ») : la photo de l'arche couvre toute la
  strate d'ouverture (hauteur min(100svh − en-tête, 900 px), cover, calée en bas), titre, chapeau et bouton posés en
  haut à gauche sur un voile de terre (radial depuis le coin, terre-0 0,94 → 0), légende (sujet, réalisation, « En
  cours ») en pied de photo sur un dégradé terre-5. Mesures 1440×900 : section 0,77 → 1440×824, photo x 240 → 1440
  (1200 × 824), h1 y 113, bouton bas à 447 px, légende dans l'écran.
- 390×844 : photo pleine largeur au bas du premier écran (hauteur ≤ 135vw = 527 px, l'arche entière tient en
  largeur), haut fondu dans la terre sous le titre ; h1, chapeau et bouton (bas à 390 px) visibles sans défiler.
  Un premier essai (photo sur toute la hauteur, 987 px de large rendus) ne montrait que l'intérieur de l'arche : écarté.
- Dans le système : mêmes tokens (terre-0, terre-5, accent bleu acier sur le bouton), même typo, rayon 0, aucune
  ombre ni effet ajouté ; l'arche (LCP) reste immobile, aucune animation nouvelle. La coupe garde son ordre (arche,
  blocs, trait de sol, dalle, fondations, fouilles).

### Ce qui n'est pas appliqué à la lettre, et pourquoi
- « Bord à bord » au sens strict (1440 px de photo à 1440) : non. `actifs.json` borne neuf-04 à `largeur_max` 1200 et
  la règle 6 du rôle 06 interdit d'afficher une photo au-delà. La photo est donc collée au bord droit et bornée à
  1200 px : bord à bord jusqu'à 1296 px de fenêtre ; à 1440 il reste 144 px de terre à gauche (sous la jauge et le
  voile, fondus sur 3 à 14rem), à 1920 la photo occupe 62 % de la largeur. Taille rendue mesurée : 1200 px à 1440 et
  1920, 1184 à 1280, 1200 à 768, 703 à 390 (≤ `largeur_max` partout).

## Preuves

- Avant : `data/portfolio-entreprise-generale-v2/heros/tour-1/entreprise-generale-v2-d15-bureau.png` et `-mobile.png`
  (titre sur fond brun uni, photo cadrée dessous).
- Après : `qa/revision-heros/apres-1440-no-preference.png`, `apres-390-no-preference.png`, planche 1280 / 1920 / 768 /
  1440 réduit `planche-largeurs.png` ; `apercu.png` recopié (1440×900).
- Mouvement normal et réduit, 1440 et 390 : captures identiques hors de la jauge (différence bornée à x 9 → 17 à 1440,
  barre de jauge y 96 → 98 à 390) ; aucun état d'animation sur l'ouverture.
- Lisibilité sur le voile (90e centile du fond derrière le texte) : h1 9,9:1 et chapeau 6,6:1 à 1440 ; 10,8:1 et 7,0:1
  à 390.
- Build OK (21 pages). `controle-gabarit` (`qa/controle-revision.json`) : **0 FAIL**, 19 WARN (page-pauvre 17,
  cliche-metier 2 : les mêmes qu'à la phase 3), aucun `image-surdimensionnee`.

## Effet sur la collection

Types de héros rendus en photo cadrée : d02, d06, d12 = 3 (plafond tenu). d12 et d15 ne partagent plus le motif
« arche cadrée au centre sous le titre » : d15 ouvre sur un écran entier de chantier (coffrage, armatures,
échafaudage) dans la terre sombre, d12 garde sa fenêtre cintrée cadrée sur fond bleu saturé.
