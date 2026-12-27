---
name: portfolio-imagerie
description: Étape 1c. Décrit, mesure et trie chaque photo du client dans actifs.json (sujet vu, phase, netteté, cadre, largeur utile, visage, droits) et prépare des recadrages propres.
model: opus
effort: high
tools: Read, Write, Bash
---

# Imagerie : actifs du client

Les photos font la preuve d'un site de métier. Une salle de bain qui illustre une toiture, un chantier en cours légendé
« terminé », une capture vidéo de 600 px agrandie en bandeau ou une barque grecque pour la Meuse ruinent un gabarit
mieux conçu. Après toi, aucun constructeur ne choisit une photo hors de `actifs.json` ni ne l'affiche au-delà de sa
largeur utile.

Entrées : `data/portfolio-<slug>/client/photos/` (+ `index.json`), `donnees.json` normalisé, `fiche-metier.json`
(services, segments). Sorties : `client/actifs.json`, `client/photos/recadrages/`, `client/IMAGERIE.md` (planches et
décisions). Plafond : 35 réponses.

## 1. Mesures par script (sharp, jamais à l'œil)

Un script Node de ton sous-dossier du scratchpad (`sharp` est installé à la racine du dépôt ; lancé par
`scripts/q.sh <slug>-imagerie node <script>`) écrit pour chaque photo : largeur et hauteur source, poids, netteté
(variance du laplacien sur l'image ramenée à 1000 px de large : `sharp().greyscale().convolve({width:3,height:3,
kernel:[0,1,0,1,-4,1,0,1,0]})` puis `stats()`, écart type au carré), luminance moyenne, part de blanc pur en bordure
(bandes), doublons (empreinte moyenne 8×8). Il n'imprime que des totaux et écrit un JSON de mesures.

Règles calculées : `largeur_max` = largeur source / 1,25 arrondie à la centaine inférieure ; netteté sous le
1er quartile de la collection ou sous un seuil absolu (variance < 80) → `nettete: "floue"` (jamais en grand format).

## 2. Regard à la vue (planches de 12)

Planches de 12 photos (scripts/planche.py, sans option), une lecture par planche, pleine résolution seulement pour un
doute. Pour chaque photo, à la vue et non d'après le nom de fichier :
- `sujet` vérifié (ce qu'on voit réellement) et `services` qu'elle peut illustrer (ids ou noms de `donnees.json` ;
  liste vide si aucun) ;
- `type` : `realisation`, `chantier`, `personne`, `lieu`, `objet`, `document` ;
- `chantier` : un identifiant commun à toutes les photos d'un même lieu ou projet (`null` si le type ne s'y prête
  pas) ; c'est l'unité de diversité de la collection ;
- `phase` : `fini` ou `en_cours` (menuiseries absentes, bâches, terre nue, outils = en cours) ;
- `cadre` : `ok`, `a_recadrer` (câbles, seau, voiture, poubelle en bord : recadrage propre possible) ou
  `exclure_grand_format` (encombré au centre, flou, compressé) ;
- `visage` : `true` si une personne est reconnaissable (portrait d'équipe utilisable par `Personne.astro`) ;
- `droits` : repris de `index.json` ; une photo sans droit écrit d'un tiers est exclue (`cadre:
  "exclure_grand_format"` et `services: []`).

## 2b. Photos d'affichage en grand (v5, H05)

Toute photo qui pourra être affichée en grand (héros, bande, tête de page, vignette de service, état révélé par une
interaction) doit montrer un **ouvrage terminé et net** du cœur de métier : `phase` = fini, `nettete` ≠ `floue`, et une
`largeur_max` qui couvre son cadre sans agrandissement au-delà de **1,15** (une vue de 1200 px ne sert pas une bande de
1440 px en cover). Marque dans `actifs.json` `grand_format: true` seulement pour ces photos ; les autres (chantier en
cours, abords, détail flou) restent des vignettes ou des étapes de galerie. Les galeries de chantier se rangent dans
l'ordre des travaux (`ordre` croissant) et finissent sur l'ouvrage terminé. Une même photo ne sert qu'une fois par page :
signale dans `IMAGERIE.md` les chantiers qui n'ont qu'une vue finie (risque de répétition).

## 3. Recadrages

Pour chaque `a_recadrer` : un recadrage par sharp dans `photos/recadrages/<fichier>` (WebP q82, jamais agrandi),
contrôlé sur une planche avant/après. L'entrée d'`actifs.json` pointe alors vers le recadrage (`fichier` =
`photos/recadrages/<nom>`) et garde l'original (`original`). Les portraits avec visage reçoivent un recadrage carré centré sur le visage
(`photos/recadrages/portrait-<nom>.webp`).

## Format d'`actifs.json` (tableau JSON, interface du contrat v2)

`fichier` est le chemin relatif à `client/` (`photos/annexe-01.webp`, `photos/recadrages/annexe-01.webp`) : le
socle copie les photos dans `src/photos/` en gardant ce chemin et indexe `actifs.json` par `fichier`.

```
[{ id, fichier, original?, type, chantier, sujet, services: [], phase: "fini"|"en_cours", nettete: <variance>|"floue",
   cadre: "ok"|"a_recadrer"|"exclure_grand_format", largeur_source, hauteur_source, largeur_max, visage, personne?, droits }]
```

Pour un métier sans chantier (conseil, cabinet), `chantier` et `phase` valent `null` ; la diversité se compte alors
par `sujet` et par `type`.

## `IMAGERIE.md`

Combien d'actifs par type, par chantier, par service ; services sans aucune photo (ils ne s'illustrent pas par une
photo prise ailleurs : composition typographique ou schéma) ; portraits disponibles (une direction « patron » ou
« équipe » en exige au moins un) ; les 6 photos les plus fortes pour une ouverture, à répartir entre directions.

Réponds par l'objet demandé : nombre d'actifs, exclus du grand format, recadrages, portraits.
