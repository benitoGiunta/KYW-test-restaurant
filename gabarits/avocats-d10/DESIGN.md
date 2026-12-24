# avocats-d10 · Panneaux empilés

## Concept Card
- Idée : les neuf matières de Heger sont des panneaux arrondis posés en pile ; chacune a sa scène au trait (un lieu, une action), jamais une icône.
- Métaphore : les plaques d'un carnet de croquis d'expert, posées sur la table de chantier.
- Signature : la pile dès l’ouverture (panneau 01 « Droit de la construction » + bords des 8 suivants, compteur 01 / 09) ; au défilement chaque panneau recouvre le précédent, qui recule (scale 0,94, assombri) au scrub ; chaque scène se trace à l’entrée, l’ocre en dernier.
- Moment mémorable : le sanglier dans le champ retourné (panneau 02, bail, voisinage et dégâts de gibier).
- Verbe : empiler.

## Système
| Rôle | Valeur |
|---|---|
| tourbe (fond) | #1E1914 |
| tourbe 2 (panneau brun) | #2D261E |
| céladon (trait, panneau) | #B7D3C0 |
| céladon pâle (panneau) | #E3EEE6 |
| ocre (accent : un seul élément par scène, actions) | #D9A441 |
| texte clair / texte sombre | #F3F1EA / #1E1914 |

- Typo : Archivo (Google, 400/600, -0.02em) pour titres et texte ; Erode italique (Fontshare) seulement au survol de l'index. Aucun titre à mot italique.
- La scène est toujours céladon sur fenêtre tourbe (radius 20 px), quel que soit le panneau ; trait 1,5 px régulier (`vector-effect`).
- Grille 12 colonnes ; panneaux 10/12 centrés ; index 5/12 à gauche. Radius 32 px (panneaux), 999 px (boutons).
- Mouvement : pile (sticky, scrub en phase 2), tracé des scènes, révélations. Pas de préchargeur : l'entrée du panneau 01 est l'intro.
- Chaque page intérieure reprend la mécanique : panneau de tête avec ses bords, sections en panneaux qui se chevauchent.

## Wireframes
```
Accueil 1440                              390
┌ Heger · nav ·············(Rendez-vous|Appeler)┐   ┌ Heger ·········· Menu ┐
│  ╭ 01 / 09 ──────────────┬──────────────╮     │   │╭ scène 60vw ─────────╮│
│  │ Avocats à Namur (h1)  │              │     │   ││ 01/09 Construction  ││
│  │ Droit de la           │  scène       │     │   ││ situation, avocats  ││
│  │ construction          │  fissure     │     │   │╰╮ [RDV matière]      ││
│  │ « situation »         │              │     │   │ ╭ scène sanglier ───╮│
│  │ avocats · 2 questions │              │     │   │ │ ...               ││
│  ╰ [RDV matière] [Voir] ─┴──────────────╯     │   └ [Rendez-vous|Appeler]┘
│    ╰──────── 8 bords qui dépassent ────╯      │
Pile : 9 panneaux sticky → Index (liste 5/12 + compte des mémos) → Avocats (bandes) → Honoraires (panneau clair) → Pied
Matière : panneau de tête (scène) · situations et sous-matières · FAQ · mémos · avocats · RDV
Mémos : panneau de tête · listes par matière (liens vers les articles du cabinet)
Avocats : panneau de tête · 5 avocats en bandes · 2 assistantes · valeurs, services, formation, réseau
Honoraires : panneau de tête · barème (table) · frais, débours, TVA, convention, protection juridique
Rendez-vous : panneau de tête · formulaire (matière préremplie) · documents et étapes (exemple)
Contact : panneau de tête · adresse, téléphone, heures · juridictions · accès
404 : panneau vide au trait, « Cette pièce manque à la pile »
```

## Test de généricité
Sans le nom, restent les neuf matières réelles de Heger, dont les dégâts de gibier propres à la province : aucun cabinet urbain n'a cette pile.

## Références
avvr (panneaux, tenue sombre, sans vert, sans mot italique, sans bande photo), eliott-markus (une forme par expertise, ici une scène), bureaubrandeis (finesse du trait).
