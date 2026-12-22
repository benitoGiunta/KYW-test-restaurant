# Révision 2 : entreprise-generale-d11-carnet-de-chantier (corrections de JURY-2.md)

22/12/2026. Corrections faites dans le système du gabarit (Martian Mono / Plex Sans, papier, rouge repère, verbe
« annoter ») ; la signature (le repère qui se pose) est retravaillée elle-même (contenu du cadre, poignées, voile),
sans effet ajouté. Vérification ciblée : build `scripts/q.sh d11-rev2-build` (OK), captures Playwright sur `dist/`
servi (port 4563 ; journaux `.logs/d11-rev2-cap.log`, `d11-rev2-v.log`, `d11-rev2-w.log` ; images
`/tmp/claude-0/s/467410499116/scratchpad/d11rev2/`). 0 erreur console, 0 débordement horizontal (accueil, albums,
devis ; 360, 375, 390, 414 et 1440).

| # | Correction | État | Preuve |
|---|---|---|---|
| 1 | F2 design : légendes des paires/vignettes à un mot par ligne au téléphone | fait | Sous 600 px, `.planche--vignette figcaption` en une colonne : « Pl. 14 » au-dessus, légende sur toute la largeur de la vignette ; `overflow-wrap: normal` sur les spans de légende. Capture `m-rangee1.png` : « Annexe à toit plat, bardage bois et panneaux… », « Détail d'angle d'un bardage en bois », aucun mot coupé ; `m-rangee0/2.png` idem. |
| 2 | F2 usabilité : légendes tapées lettre à lettre, tronquées au défilement | fait | `repere.ts` : au téléphone (≤ 860 px) la légende entière apparaît en fondu de 0,2 s, lancé à 0,15 s (pendant le tracé), sans SplitText (moins de nœuds, aide aussi le FPS mobile) ; au bureau, écriture plafonnée à 0,3 s par légende (contre 0,9 s) et commencée à 0,2 s. Mesures : téléphone, défilement à la molette, légende de la vignette entrée opacité 0,99 à 350 ms puis 1 (`d11-rev2-v.log`) ; bureau, 35/35 caractères visibles 650 ms après l'entrée (`dEcriture650`). |
| 3 | F2 créativité : la sélection est un rectangle vide | fait | `Cadre.astro` : 8 poignées (angles puis milieux, posées en cascade) ; étiquette rouge du repère posée sur le cadre (« Baie cintrée », « Grande arche », « Échafaudage »…) sur toutes les planches non vignettes, dévoilée de gauche à droite après les poignées, placée au-dessus, dessous ou dedans selon la place, ancrée à droite si le cadre commence au-delà de la moitié ; voile sombre hors sélection (box-shadow 0,28, 0,42 au survol/focus) qui fait ressortir la zone désignée, posé avec le tracé (classe `est-pose`). Ligne « Repère : » retirée de la légende quand l'étiquette est là. Contrôle : 0 étiquette hors photo sur `/`, `albums/{neuf,abords,transformations}`, `le-patron` à 1440 et 390 ; captures `d-maitresse.png`, `d-maitresse-hover.png`, `pl-voile.png`, `m-hero.png`, `m-neuf.png`. Reduced motion / sans JS : tout peint d'emblée (états initiaux sous `html.motion`). |
| 4 | F2 design : pied, Services et formulaire génériques | fait | Pied en cartouche de planche : cases à filet gauche, titres mono 600 en capitales précédés du □ rouge des repères (`d-pied.png`). Services numérotés « Poste 01 » à « Poste 06 » en mono rouge au-dessus de chaque famille (`d-services.png`). Champs du formulaire : focus = repère rouge à quatre poignées autour du champ (mêmes pseudo-éléments que les CTA, wrapper `.champ`) et bordure rouge (`d-devis-focus2.png`, `rgb(194, 53, 43)` mesuré). |
| 5 | F3 usabilité : « Services » mangé par le fondu de la nav mobile | fait | « Patron » au lieu de « Le patron » sous 860 px (`nav__court`) ; nav 262/262 px sans défilement de 375 à 414 px ; fondu gardé seulement sous 375 px (360 : 262/255). |
| 6 | F3 technique : FPS mobile et poids des images | non fait | Plus d'une ligne (revoir `sizes` par variante et mesurer) ; le retrait de SplitText au téléphone (correction 2) allège déjà le travail au défilement. À mesurer au jury 3. |
| 7 | F3 usabilité : sommaire en `colorOnly` | fait | Survol et focus des entrées de l'index : filet rouge en marge + retrait (comme l'état actif) ; mesuré `rgb(194, 53, 43) 3px 0px 0px 0px inset`. |
| 8 | F3 contenu : méthode trouée | fait | Plus de « (illustratif) » par étape ; une seule mention sous la frise, calculée depuis les données : « Étapes 02 et 04 : selon l'entreprise ; les autres sont illustratives. » (`d-methode.png`). |

## Fichiers touchés
`src/components/{Cadre,Planche,Header,Footer,Services,DevisForm,Methode}.astro`, `src/motion/repere.ts`,
`src/styles/base.css`, `DESIGN.md`, `ETAT.md`.

## Points à surveiller (jury 3)
- Voile hors sélection : assombrit 28 % de chaque photo hors cadre ; à juger sur les planches claires (ciel).
- Étiquette en `nowrap` avec ellipse au-delà de max(largeur du cadre, 14em) : aucun cas tronqué vu, mais un repère
  long sur une petite vignette d'album le serait (les vignettes n'ont pas d'étiquette).
- Piège rencontré : le pseudo-élément agrandi (`scale(1.12)`) des CTA, réutilisé sur un champ pleine largeur, créait
  16 px de débordement horizontal au téléphone ; ramené à `scale(1.02)` pour `.champ`.
