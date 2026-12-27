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
lis l'idée, la signature et le premier écran). Les autres FAIL (matrice, champs, bloc `v3`) donnent au moins
`A_REPRENDRE`.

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
   direction qui reprend fond + place du titre + mécanique est une copie. Regarde aussi la capture de signature au
   milieu de page, et compare les mécaniques entre directions (deux « choisir puis panneau latéral » = doublon).
7. **Règles R, G et H** (`agents/portfolio-creation/REGLES.md`) et **décisions du propriétaire**
   (`data/portfolio-<slug>/DECISIONS.md`) : **`A_REPRENDRE` au moins** pour une direction
   - dont le concept **remplace l'entrée par service** au lieu d'y retomber (R1) : services absents des deux premiers
     écrans, entrée principale par matière (d05 d'entreprise-generale-v2), par un cas unique (d02) ou par un
     sous-segment ; `v3.services.presentation` vague ;
   - qui **joue tout sur un cas, une matière ou un segment** (R10 : d04, tout sur l'annexe et le garage) ;
   - dont **une animation n'apporte aucune information** (R4 : clic qui surligne, dépliant de d12) ou dont le
     déclencheur n'est pas visible avec ce qu'il change (d01 : liste sous l'image) ;
   - qui **énonce son credo** en titre ou le répète sur chaque section (R3 : d05, d09, d10) ;
   - dont le premier écran prévu dépasse 3 images, 2 niveaux de titre ou 1 + 1 appels (R2 : d03), ou dont le
     concept ne laisse qu'un fond et aucun relief (R8 : d10, d12, sites « crus ») ;
   - dont la signature ne se lit pas au premier écran sans geste, au bureau ou à 390 (G01 :
     `v3.signature.premier_ecran` vague, ou qui dépend d'un clic, d'un survol, d'un défilement) ;
   - dont l'échelle typographique est plate (G03 : h1 < 1,5 × h2 à 1440 ou à 390 dans `v3.echelle`, nom de
     l'entreprise en texte faible sans logotype) ;
   - dont le premier écran prévu est déséquilibré ou **laid** (G09, G14 : colonne vide d'un tiers, sous-titre et
     appels mêlés, panneau sur ce qu'il commente, photo d'ouverture en chantier, floue ou d'abords ; contre-exemple :
     le héros de d10 EG v3, bonne palette, bonne idée, structure « très moche ») ;
   - qui prévoit un ornement systématique sur toutes les vignettes (G07) ou un déroulé générique répété sur toutes les
     pages service (G04 : les étapes sont propres à chaque service ou absentes) ;
   - dont le héros ne tient pas entier à 1366×768 ou laisse un vide de plus de 120 px (H06), dont une interaction est
     fermée au repos ou ne révèle rien d'absent au repos (H07), dont la photo d'ouverture n'est pas `grand_format` ou
     serait agrandie au-delà de 1,15 (H05), dont `mobile_390` ne tient pas l'en-tête sur une ligne ni le premier écran
     (titre, appel, début des services) (H09), ou dont le bouton principal mène ailleurs qu'à une page avec formulaire
     et téléphone (H11) ;
   - qui réinvente un composant commun (page Services, filtres, rangées, appel final, en-tête) au lieu de l'habiller
     (H02) : la variante se décrit en jetons et classes, pas en nouvelle structure ;
   - qui contredit une décision de `DECISIONS.md`.
   Référence positive à citer : d07 « Maison en coupe » (la coupe distribue les services). À l'échelle de la
   collection, aucun segment ne domine (segment principal de plus d'un tiers des directions : reprises désignées).
8. **Tours suivants** : compare entre eux les premiers écrans repris (une reprise crée souvent un nouveau doublon) et
   relis tes consignes précédentes ; chiffre à 1440×900 toute taille avant d'en faire une consigne (une consigne qui
   contredit le cahier, « phrase 40 px » contre « plus de la moitié de l'écran », est pire que pas de consigne) ;
   vérifie les contrastes des palettes reprises.

Une réserve sur une direction `OK` s'écrit comme une consigne impérative et vérifiable dans la section de la direction :
l'auteur la recopie dans `consignes_construction` à la reprise (sinon elle n'atteint pas le constructeur). Une consigne
« commune » se répète dans chaque direction qu'elle touche.

Termine par la liste ordonnée des reprises (id, verdict, quoi changer, pourquoi) et le verdict global `OK` ou
`A_REPRENDRE` (`A_REPRENDRE` dès qu'une direction est `A_REPRENDRE` ou `A_REMPLACER`). Rends dans `a_reprendre` les
ids des deux catégories.
