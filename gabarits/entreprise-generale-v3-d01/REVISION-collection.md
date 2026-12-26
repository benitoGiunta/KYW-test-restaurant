# Révision finale (revue de collection) · entreprise-generale-v3-d01

Entrée : section « d01 » de `data/portfolio-entreprise-generale-v3/REVUE-COLLECTION.md` (F0, F1 ×2, F2) et défauts
communs qui concernent d01 (n° 1 photo d'ouverture du cahier opposable, n° 2 mots coupés, n° 3 galeries de fiche).
Port 6360, preuves dans `<scratchpad>/entreprise-generale-v3-rev-d01/` (script `mesure.mjs`, captures `avant-*`,
`apres-*`, `final-*`, planches `pl-accueil.png`, `pl-fiches-1440.png`).

## Arbitrages
- **Photo d'ouverture** : F1 de collection et cahier (`photo_ouverture: sanitaire-05`, `chantier_ouverture:
  salle-de-bain-sous-toiture`) priment sur la correction F2 #15 du jury p1 (« accueil ouvert sur la construction
  neuve »). Le cadre ouvre donc sur la ligne « Aménagements intérieurs » (`serviceAuRepos = 'interieur'`), avec
  `sanitaire-05`. `neuf-01` ne reste dans le cadre qu'au survol de « Construction neuve » (jamais à l'ouverture).
- **Photo jamais répétée sur l'accueil** : `sanitaire-05` était aussi la couverture de la salle de bain dans la rangée
  « Sur nos chantiers » ; la couverture devient `sanitaire-08`, celle que la revue cite (vue d'ensemble, retenue en 7b,
  déjà prioritaire dans `charger.ts`). Elle devient aussi la tête de la fiche salle de bain ; `sanitaire-05` passe dans
  ses autres vues. Page service intérieur : héros `sanitaire-05`, la photo de corps devient `direct-2592` (ancienne
  photo du cadre) pour ne pas doubler le héros.
- **Galerie « D'autres vues » sous `largeur_max`** : la grille à ratio unique ne peut pas être « large » chez les
  combles : les deux vues restantes sont des sources de 309 × 550 px, `largeur_max` 200 (actifs.json), et floues.
  Elles gardent leur format (9:16, 200 px) plutôt qu'un recadrage qui les agrandirait au-delà du cahier ; la bande
  n'est plus vide parce que la section passe en `groupe` (titre et état à gauche, cases à droite). Pas d'éclaircissement
  des photos (aucune version redressée au dossier) ; photos en meilleure définition ajoutées à
  `client/a-demander-au-client.md`.

## Corrections
| Niv. | Correction | Statut | Ce qui a été fait | Preuve |
|---|---|---|---|---|
| F0 | Liste des services coupée sous 900 px | fait | La ligne de service gardait la piste de vignette de 64 px (aucune vignette rendue) : le nom tombait dans 64 px. Sous 900 px : une colonne (nom pleine largeur, ligne « inclus » dessous). Défaut commun n° 2 appliqué au gabarit : `h1, h2, h3, [class*="titre"], .services__nom { overflow-wrap: normal; hyphens: manual }` (le `break-word` reste sur `body` pour les adresses). | Mots coupés mesurés par `Range.getClientRects` sur h1/h2/h3/titres/noms, 9 routes × 1440, 1366, 1024, 768, 390, 360 : **32 avant** (accueil 768 : 11, 390 : 11, 360 : 10 ; « Construction », « Extensions », « annexes »…) → **0 après**. scrollWidth = largeur partout. `avant-accueil-390.png` / `final-accueil-390.png`. |
| F1 | « D'autres vues » disparates (annexe brique, combles) | fait, étendu aux 9 fiches | `realisations/[slug].astro` : cases de même largeur `--w` et même ratio `--r`, choisis au build parmi 16:9, 16:10, 3:2, 4:3, 1, 4:5, 9:16 de sorte que la largeur effective de chaque photo recadrée reste ≤ sa largeur permise (score = surface × part visible de la photo la plus recadrée). Une vue seule, ou celle qui écrase la grille (gain ≥ 1,5), rejoint le héros (`.vue-suite`, sous le texte à ≥ 900 px, après la photo de tête en mobile). Section en `groupe` (titre à gauche). | Fiches à 1440 : annexe brique → plus de section, `annexe-03` 471×294 dans le héros ; combles → `renovation-01` au héros, grille 2 × 200×356 (9:16) ; salle de bain → 2 × 380 (4:3), `sanitaire-06` au héros ; terrasses → 3 × 4:3, `terrasse-01` au héros ; abords 3 × 3:2 ; garage 2×2 en 16:9 ; maison et annexe bois 2 cases. `pl-fiches-1440.png`, `final-*-390.png` (2 colonnes égales à 390). |
| F1 | Photo par défaut `neuf-01` = héros de d04 | fait | Voir arbitrages : cadre d'ouverture `sanitaire-05`, ligne active « Aménagements intérieurs » (filet rouge), rangée en `sanitaire-08`. | Mesure : `.vue.est-active img` = `sanitaire-05` à 1440 ; une seule occurrence de `sanitaire-05` parmi les images visibles de l'accueil ; `apercu.png` (1440×900). |
| F2 | `apercu.png` périmé | fait | Recapturé à 1440×900 après le dernier build (cadre sur `sanitaire-05`). | `find src -newer apercu.png` : vide. |
| F3 | WARN image-surdimensionnee sur la tête des combles | fait (une ligne) | `sizes` de la photo de tête borné à sa largeur permise quand elle est < 760 px. | contrôle final |

## Contrôle
`scripts/build-site.mjs` + `elaguer-dist.sh` puis `controle-gabarit.mjs` (`qa/controle-revision.json`) :
**20 pages, 0 FAIL, 25 WARN** (page-pauvre 14, cliche-metier 7 « devis gratuit » imposé, image-surdimensionnee 2 sur
`/realisations/`, phrases-copiees-accueil 2 sur /contact/ et /services/). Avant révision (jury p3) : 0 FAIL, 26 WARN ;
les WARN restants sont tous antérieurs (aucun nouveau).

## Reste
- page-pauvre (14 pages) : données du dossier, défaut commun n° 6.
- image-surdimensionnee sur l'index des réalisations (cartes de 300-360 px servies en 760 px) : F3, non traité.
