# Révision 1 : entreprise-generale-d05-parcelle-aux-cles (d'après JURY-1.md)

22/12/2026. 11 corrections traitées sur 11 (3 F1, 5 F2, 3 F3). Rebuild final OK
(`scripts/q.sh rev1-build node scripts/build-site.mjs gabarits/entreprise-generale-d05-parcelle-aux-cles`).
Preuves : captures ciblées (serveur port 4517, arrêté) `/tmp/claude-0/s/467410499116/scratchpad/d05rev1-pl1.jpg`,
`d05rev1-pl2.jpg`, `d05rev1-pl3.jpg` (planches), 0 erreur console, aucun débordement (1440 et 390) ; greps sur `dist/`.
Pas de QA complète : la passe de jury 2 la fera.

| # | Correction | État | Ce qui a été fait | Preuve |
|---|---|---|---|---|
| 1 | F1 design, cordeau structurant | fait | Craie 5 px (au lieu de 3) dans une boîte de 27 px ; **poussière de craie figée** de part et d'autre (filtre `#poussiere` : grain seuillé, dégradé vertical, dans `Base.astro`) ; la ligne **porte le numéro de l'étape** (étiquette de craie `.cordeau__n`, bord gauche de la grille) qui arrive avec le claquage (`motion/cordeau.ts`). Reste dans le système (craie, claquer, horizontal, pas de trait vertical). | pl1 (« 03 » sur la ligne de Dalle), pl3 (poussière sous l'ouverture, « 02 » en mobile) |
| 2 | F1 design, composition variée + devis | fait | Champ `compo` par étape (`data/site.ts`) : 01 plein (21:8 pleine largeur), 02 duo serré (8+4 col., gouttière 6 px, même hauteur), 03 détail (grande + détail carré recadré), 04 triptyque (3e photo `garage-piscine-03` ajoutée), 05 côte, 06 inverse. La relance occupe la colonne libre sous la petite photo (plus de colonne vide). Devis : formulaire en 1-7, en regard d'une photo de chantier et de « Ce qui se passe après » (4 temps, marqué exemple). | pl1, pl3 ; `grep data-compo` : 6 compositions sur /les-etapes/ ; pl2 (devis) |
| 3 | F1 usabilité, CTA qui répondent | fait | `.btn` : un cordeau de craie 4 px claque sous le bouton (scaleX, expo) et le bouton monte de 3 px au survol et au focus ; même trait sous les onglets « Avant de commencer » (Visite…) et sous le nom de l'entreprise (logo). | pl2 (zoom survol « Préparer l'e-mail ») |
| 4 | F2 technique, images mobiles | fait | Variante 800 px de chaque photo > 900 px (28 fichiers, sharp) et `srcset`/`sizes` dans `Photo.astro` (mobile `300px` force la 800, comme le hero ; desktop selon la largeur réelle : 100vw plein, 60vw grande, 30vw petite) ; teinte moyenne de chaque photo en `background-color` pendant le chargement (`src/data/images.json`). | currentSrc en 390 : `garage-piscine-05-800.webp`, `annexe-01-800.webp`… ; en 1440 : originaux pour les grandes. LCP mobile non remesuré (jury 2). |
| 5 | F2 créativité, accueil ≠ Les étapes | fait | Accueil = parcours court : une photo par étape (`Etape court`), sans « Dans nos travaux », composition alternée gauche/droite, ouverture sur la maison finie (`neuf-03`, « les clés ») pour ne plus répéter la photo de l'étape 01 ; « Avant de commencer » quitte l'accueil ; la baie cintrée renvoie à « Toutes les réalisations ». Les étapes = méthode complète (avant, six étapes à toutes photos, chantier et réception). | pl3 ; `grep data-compo` index : plein/gauche/droite |
| 6 | F2 contenu, méthode + filtre | fait | « Avant de commencer » (sur /les-etapes/) : Visite, Devis gratuit, **Permis et aides**, **Planning**, Préparation ; « Le chantier et la réception » : Chantier, **Réception provisoire**, **Réception définitive** ; ajouts marqués exemple. Réalisations : filtre par type (Tout, Rénovation, Extension, Construction neuve, Intérieur ; `aria-pressed`, sans JS tout reste affiché). | pl3 (onglets) ; filtre « Extension » : 2 réalisations visibles |
| 7 | F2 usabilité, disponibilités + délai | fait | Formulaire de visite : « Quand pouvons-nous passer ? » (semaine matin, semaine après-midi, samedi matin ; marqué exemple). Sous les deux formulaires : « Réponse sous deux jours ouvrables » marqué exemple. | pl2 (rendez-vous) |
| 8 | F2 design, champ fichier | fait | Input masqué mais focalisable, bouton « Choisir des fichiers » et « Aucun fichier choisi » / nom ou nombre de fichiers, en français. | pl2 (devis 390) ; `grep -c Choose` = 0 |
| 9 | F3 design, filigrane et flou | fait | Filigrane « DE » retiré par recadrage (85 % haut-gauche, même proportion) de 6 photos (`garage-piscine-04/05/06/07/08`, `exterieur-07`) ; baie cintrée réduite (6 + 4 colonnes au lieu de 8 + 4). | `/tmp/…/scratchpad/p2.jpg` ; dimensions dans `images.json` |
| 10 | F3 contenu, relances | fait | Une relance par étape (« Votre terrain attend la pelle ? », « Vos plans sont prêts ? », …), espace insécable avant « ? ». | pl1, pl3 |
| 11 | F3 design, apostrophes | fait | 47 apostrophes droites remplacées par ’ (Python, lettres de part et d'autre) dans les pages, composants et données. | `grep "[[:alpha:]]'[[:alpha:]]"` sur le HTML : 0 |

## Points pour le jury 2
- Étapes de l'accueil : `min-height: 100svh` gardé (pin du claquage) ; une bande vide subsiste sous la relance de l'étape 01 en 1440.
- LCP mobile réalisations et services à remesurer avec les variantes 800.
- `src/data/site.ts` garde l'ancien objet `dimensions` (non utilisé par `Photo.astro`, qui lit `images.json`).
