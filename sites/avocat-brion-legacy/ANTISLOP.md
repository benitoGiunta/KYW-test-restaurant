# Passe anti-slop · avocat-brion-legacy · 2026-12-24 (avocat-v1)

## Mesure Impeccable 4.13.20 (`detect --json --no-config dist/avocat-brion/legacy/`)

| | total | slop | quality | défauts distincts |
|---|---|---|---|---|
| Avant | 0 | 0 | 0 | 0 |
| Après | 0 | 0 | 0 | 0 |

Passe manuelle en plus (CSS : capitales, flèches, dégradés décoratifs, ombres, boucles ; texte visible et méta) : aucun tell visuel.

## Changements
- Texte : « Faire connaissance avec votre avocat » devient « Lire le parcours de Me Brion » (action réelle).
- Texte : méta-description Déontologie réécrite sans chute à deux-points.
- Qualité (REVUE-2 N1) : lien PDF en ligne dans son paragraphe, le point final ne passe plus seul à la ligne.
- Qualité (REVUE-2 N3) : 404, marge entre le titre et la phrase.
- Faux contenu : aucun. Faits : aucun modifié.

## Gardé
- Devise « Une relation basée sur l’écoute, la confiance et l’efficacité » : triade, mais texte du cabinet (DESIGN.md, Keeps).
- « La conduite de votre dossier » en trois colonnes, « cabinet à taille humaine » : texte du cabinet.
- Registre des matières, dont « Également traitée » répété (signature, colonne d’un tableau) ; numéro en très grand.
- Mise en garde du formulaire : formulation imposée par la déontologie.
- 12 px sur la mention et « Réalisé par » : composant commun `packages/kyw-footer`, hors périmètre.

## Contrôles
- Build : 10 pages. Captures 1440 et 390 (accueil, Déontologie, 404) : site inchangé d’aspect, 0 débordement.
- Grep déontologie sur `dist/` : 0 occurrence des termes interdits. `noindex` et mention maquette présents.
