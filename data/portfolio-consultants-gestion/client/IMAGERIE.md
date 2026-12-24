# Imagerie · CLOSING (consultants-gestion) — étape 1c, 24/12/2026

Planches de contrôle : `imagerie/planche-1.webp` (les 12 fichiers sources), `imagerie/planche-2.webp` (les 11 recadrages
carrés). Mesures par sharp (script de scratchpad), regard à la vue planche par planche.

## Inventaire

| | Nombre |
|---|---|
| Entrées d'`actifs.json` | 23 |
| Portraits sources (3:4, type `personne`, visage) | 11 |
| Recadrages carrés centrés sur le visage (`photos/recadrages/portrait-*.webp`) | 11 |
| Logo (type `document`) | 1 |
| Exclus du grand format | 3 (logo, Jean-Marc Seghers source et carré) |
| Notés `floue` (règle du 1er quartile) | 6 (Oscar Demeyer, Nathan Pirotte, Théo Peters, source et carré) |
| Photos de lieu, de réunion, de mission, d'objet ou de document de travail | **0** |

Par type : `personne` 22, `document` 1. Par chantier : sans objet (`chantier` et `phase` à `null`, métier de conseil).
Par service : **aucune photo n'illustre un service** (`services: []` partout ; les consultants n'ont aucune
`expertises` renseignée dans `donnees.json`).

## Décisions

- **Une seule série** : 11 portraits noir et blanc du même shooting (même terrasse, mêmes toits clairs et même clocheton
  flous, veste sombre, chemise blanche). Collection très homogène : excellente pour une grille d'équipe, monotone
  pour toute autre chose. Les « doublons » détectés par empreinte 8×8 (Baptiste/Théo, Maxime/Olivier/Rémy) ne sont
  que ce décor commun : ce sont des personnes différentes, aucune n'est retirée.
- **Netteté** : variances 6 036 à 8 596, toutes nettes à la vue. La règle du 1er quartile (6 340) marque `floue`
  Oscar Demeyer (6 301), Nathan Pirotte et Théo Peters : grand format interdit par la règle, mais **aucun défaut
  visible** ; ne pas chercher de flou à corriger.
- **Définition** : seuls David Franeau (3 133 px), Maxime Claes (3 391), Rémy Templier (3 239), Olivier Mont et Oscar
  Demeyer (1 709) tiennent une grande taille. Frédéric Bethume (329 px), Jean-Marc Seghers (420), Nathan Pirotte et
  Théo Peters (253) : vignettes seulement (`largeur_max` 200 à 300 ; carrés 100 à 200). Thierry Dehout 664 px
  (`largeur_max` 500).
- **Jean-Marc Seghers** : tramage visible (image recompressée, pointillés dans le fond et les cheveux) →
  `exclure_grand_format`, vignette seulement.
- **Cadre** : aucun encombrement, aucun recadrage de nettoyage nécessaire. Les recadrages produits sont les carrés
  « visage » (WebP q82, côté 72 % de la largeur source, ramenés à 1 200 px au plus, jamais agrandis), contrôlés sur
  planche-2 : visage centré, épaules visibles, rien de coupé.
- **Logo** (`logo-closing.png`, 388 × 72, fond transparent, lettrage orange) : marque, pas une illustration ;
  jamais en bandeau. Sur la planche, son fond transparent est rendu noir : à poser sur fond clair ou sombre uni.
- **Écartés en amont (1a)** : `photos/originaux/visuels-composes/` (cartes de transaction, vœux, affiche de conférence,
  visuels « équipe » et « Bruxelles ») : montages avec logos et photos de tiers, hors `index.json`, **non repris**.
- **Droits** : photos publiées par CLOSING sur son propre site ; réutilisation à confirmer par le client (pas de
  tiers : conservées).
- **Texte alternatif** : `sujet` d'`actifs.json` est rédigé pour servir d'`alt` (rôle en français, tiré de
  `consultants[].role`) ; ne pas reprendre le `sujet` anglais d'`index.json` (« Senior Consultant », « de Olivier »).

## Services sans aucune photo

Tous : cession, acquisition, transmission familiale, levée de fonds, conseil financier stratégique, évaluation
d'entreprise, montage financier et modélisation, reporting financier. Ils ne s'illustrent **pas** par une photo prise
ailleurs (poignée de mains, salle de réunion, graphique de banque d'images) ni par un portrait détourné en
illustration de service : composition typographique, schéma de méthode (étapes d'une cession), chiffres réels de
`transactions` / `references`, ou extraits de cas.

## Portraits disponibles

11 portraits avec visage, chacun en deux formats : source 3:4 (`photos/<nom>`, chemin cité par
`consultants[].photo`) et carré visage (`photos/recadrages/portrait-<nom>.webp`, entrée `portrait-<id>`, champ
`original`). Une direction « patron » ou « équipe » est possible : les trois associés (David Franeau, Rémy Templier,
Maxime Claes) ont les meilleures définitions. Champs ajoutés : `personne` (nom), `personne_id` (id de
`consultants`), `role`, `format`, `note`.

**Point pour le socle et les constructeurs** : `gabarits/_socle-portfolio/src/data/charger.ts` construit `equipe` à partir
de `d.equipe`, `d.avocats` et `d.equipe_administrative`, **pas de `d.consultants`** : sans ajout de cette clé (ou alias
dans `donnees.json`), les portraits n'atteindront aucune page d'équipe.

## Les 6 photos les plus fortes pour une ouverture (à répartir entre directions)

1. `photos/david-franeau.jpg` — associé, bras croisés, regard caméra, 3 133 px : ouverture « patron ».
2. `photos/maxime-claes.jpg` — associé, sourire franc, 3 391 px.
3. `photos/remy-templier.jpg` — associé, posture droite et sobre, 3 239 px.
4. `photos/olivier-mont.png` — consultant senior, lunettes, sourire, 1 709 px.
5. `photos/recadrages/portrait-david-franeau.webp` — carré visage 1 200 px, pour une ouverture en mosaïque ou en
   colonne étroite.
6. `photos/oscar-demeyer.png` — 1 709 px mais `floue` par la règle : uniquement en colonne (≤ moitié d'écran), pas en
   plein écran.

Aucune n'est un plein cadre paysage : une ouverture photo plein écran recadrerait un portrait vertical en bande (visage
coupé ou ciel vide). Les directions qui veulent un premier écran pleine largeur passent par la typographie, un
chiffre ou un schéma, et posent les portraits en colonne ou en grille.
