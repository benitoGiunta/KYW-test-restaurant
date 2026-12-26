# Révision heros (planche tour 1) · entreprise-generale-v3-d09 « Triptyque »

## Arbitrages
- Correction de diversité seule (aucun F0/F1). Elle remet le gabarit dans la matrice (`photo_ouverture`
  terrasse-02, `chantier_ouverture` terrasse-gabions) : aucun champ de `directions.json` ne change.
- La planche demandait seulement terrasse-02 en premier volet ; garage-piscine-08 serait resté au 3e volet à 1440
  (18 % de l'écran). Le tour 2 doit vérifier « d09 sans garage-piscine » : « Construire » passe donc sur neuf-08
  (construction neuve, nette 3755, `cadre: ok`, `largeur_max` 1200, aucun autre usage à l'accueil), une photo plus
  juste que la piscine (actifs.json ne donnait à garage-piscine-08 que le service « exterieur »).
- Ordre des catégories changé partout où `VOLETS` est lu (triptyque de l'accueil et de /services/, filtres de
  l'index, contact, 404) : Aménager, Construire, Rénover, pour garder un seul ordre dans tout le site.

## Correction
| Quoi | Fait | Preuve |
|---|---|---|
| terrasse-02 ouvre le triptyque au lieu de garage-piscine-08 | fait (`src/data/gabarit.ts`, `VOLETS`) | mesure Playwright du premier écran, parts visibles ci-dessous |
| garage-et-piscine hors du premier écran | fait (Construire → neuf-08, position 50 % 55 %) | `grep garage-piscine-08 dist/.../index.html` : 0 ligne |

Premier écran mesuré (part de l'écran, ordre du DOM ; à part égale la première l'emporte, comme `planche-heros.mjs`) :
- avant (heros.json) : 1440 garage-piscine-08 0,18 · transformation-08 0,18 · terrasse-02 0,18 ; 390 garage-piscine-08 0,34.
- après 1440×900 : terrasse-02 0,176 · neuf-08 0,176 · transformation-08 0,176 (3 images, plafond 3).
- après 1366×768 : terrasse-02 0,149 · neuf-08 0,149 · transformation-08 0,149.
- après 390×844 : terrasse-02 0,34 · neuf-08 0,009 (haut du 2e volet).
- mouvement réduit 1440 et 390 : même ordre, mêmes photos. scrollWidth = largeur d'écran partout.
- Fond perçu, accent, type de héros (objet, triptyque) inchangés : la planche ne les désignait pas.

Collection après correction : garage-et-piscine ouvre 2 accueils (d02, d15), au plafond ; terrasse-gabions ouvre d09.
Segment « extérieurs/abords » d'ouverture inchangé (d05, d09, d12).

## Contrôles
- Build `scripts/build-site.mjs`, élagage, `apercu.png` recopié (haut de l'accueil changé).
- `matrice-diversite.py entreprise-generale-v3` : 15 directions, 0 FAIL, 0 WARN.
- `controle-gabarit.mjs` (20 pages, `qa/controle-revision.json`) : **0 FAIL**, 21 WARN (page-pauvre 13,
  cliche-metier 8), même total qu'avant la révision.
- `DESIGN.md` mis à jour (ordre des volets, photo de Construire, raison).
