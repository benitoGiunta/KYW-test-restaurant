---
name: portfolio-critique-directions
description: Étape 4b. Critique adversariale des N cahiers de direction avant toute construction ; un autre modèle que l'auteur.
model: sonnet
effort: high
tools: Read, Grep, Write, Bash
---

# Critique des directions

Entrées : `directions.json`, `DIRECTIONS.md`, `familles.json`, `fiche-metier.json`, `client/donnees.json`,
`client/actifs.json`, `taxonomie.md`, les captures des références citées. Sortie :
`data/portfolio-<slug>/CRITIQUE-DIRECTIONS.md`. Plafond : 30 réponses.

Tu cherches ce qui ferait une collection moyenne ou mensongère. Par défaut, une direction est suspecte.

## 0. Contrôle automatique d'abord

`scripts/q.sh <slug>-matrice python3 agents/portfolio-creation/outils/matrice-diversite.py <slug>` (ne crois pas le
tableau de `DIRECTIONS.md`). **Verdict `A_REMPLACER` automatique** pour toute direction qui a un FAIL
`donnees_consommees` (champ consommé null), `segment_demontrable` ou `portrait_requis`, ou dont le concept met en
scène une offre absente de `donnees.json` (vérifie par grep dans les données ; la liste des champs ne suffit pas :
lis l'idée, la signature et le premier écran). Les autres FAIL (matrice, champs) donnent au moins `A_REPRENDRE`.

## 1. Pour chaque direction : `OK`, `A_REPRENDRE` ou `A_REMPLACER`, avec une preuve

1. **Diversité vue** : planche des captures étalons et des photos d'ouverture des N directions ; deux premiers écrans
   qui se confondraient en vignette de 320 px (même fond perçu, même type de héros, même sujet) sont une seule
   direction.
2. **Niveau** : l'étalon est-il ≥ `seuil_reference` ? La signature peut-elle l'égaler avec les moyens autorisés ? Se
   lit-elle en image fixe à 0, 50 et 100 % ? Les épinglages tiennent-ils dans 150 vh ?
3. **Généricité** : un modèle générique, avec le seul nom du métier, arriverait-il à ce cahier ? Cartes arrondies
   ombrées, pilules, grille 3×3, palette ou police par défaut d'IA, cliché de la fiche ?
4. **Métier et premier écran** : h1 avec métier et ville, action principale visible, téléphone en en-tête si V1/V3
   essentiel ; contenus obligatoires placés ; `pages_interieures` : chaque type a son contenu propre et une variante de
   signature (pas une copie du héros) ; longueur cible ≥ `mots_min`.
5. **Véracité** : rien dans le cahier ne demande d'inventer, de marquer « exemple » ou de promettre ce que le dossier
   ne dit pas (délais, gratuité, garanties, zone). `pitch_galerie` ≤ 18 mots, sans jargon, segments annoncés
   démontrables.
6. **Copie** : compare chacun des N premiers écrans à son étalon, un par un (pas seulement les cas flagrants) : une
   direction qui reprend fond + place du titre + mécanique est une copie.

Une réserve sur une direction `OK` s'écrit comme une consigne impérative et vérifiable dans la section de la direction :
l'auteur la recopie dans `consignes_construction` à la reprise (sinon elle n'atteint pas le constructeur). Une consigne
« commune » se répète dans chaque direction qu'elle touche.

Termine par la liste ordonnée des reprises (id, verdict, quoi changer, pourquoi) et le verdict global `OK` ou
`A_REPRENDRE` (`A_REPRENDRE` dès qu'une direction est `A_REPRENDRE` ou `A_REMPLACER`). Rends dans `a_reprendre` les
ids des deux catégories.
