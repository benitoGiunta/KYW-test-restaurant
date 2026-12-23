# Passe anti-slop (23/12/2026)

## Mesures Impeccable 4.13.20 (dist)
| | total | slop | quality | distincts |
|---|---|---|---|---|
| Avant | 14 | 11 | 3 | 6 |
| Après | 14 | 11 | 3 | 6 |

Les 6 signalements restants touchent la DA ou sont des faux positifs ; les tells corrigés ne sont pas détectés par l'outil.

## Changements
- Texte : « au cœur du vieux Namur » retiré (5 endroits), chutes à deux-points et triade des titres supprimées, « Le pain avant le café. » devient « Les pains du comptoir. », « Une maison, trois générations. » devient « Trois générations depuis 1946. ».
- UI : libellés en casse de phrase (sous les heures, titres du pied et de la réservation) ; bornes du cadran de 10 à 13 px.
- Mouvement : la dérive du rai et de l'aiguille au repos (`motion/journee.ts`) s'arrête après environ 5 s (était un aller-retour sans fin) ; le pointeur la pousse toujours.
- Colophon : liste des outils « Astro, GSAP et Lenis » retirée.

## Gardés
- `cream-palette` : farine, palette protégée (DESIGN.md).
- `repeating-stripes-gradient` : mur rayé du rideau et graduations du cadran, signatures déclarées.
- `low-contrast` 1,0:1 : mesure statique d'une tranche sombre ; fond cacao visible au rendu (capture).
- `cramped-padding` : `padding-top: 0` voulu entre deux tranches de même fond.
- `tight-leading` 0,95 : interligne display déclaré.
- `flat-type-hierarchy` : petits libellés h2/h3 ; échelle des titres protégée.
- « La carte, heure par heure. », « La maison ferme. », compteur 142 : concept.

## Faits
Aucune incohérence corrigée. La date limite des commandes de Noël (22/12 à 18 h) est passée à la date de la passe ; texte gardé (fait sourcé).
