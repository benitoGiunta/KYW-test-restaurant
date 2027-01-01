# ANTISLOP · oh-happy-food · raw-skills (01/01/2027)

## Mesure Impeccable 4.13.20 (`--no-config`, dist)
| | total | slop | quality | distincts |
|---|---|---|---|---|
| avant | 6 | 6 | 0 | 2 |
| après | 5 | 5 | 0 | 1 |

## Texte (10 réécritures)
- Accueil : triade et deux-points de l'appel final. Ateliers : chapeau, note des prix, appel, « dans l'esprit de la cuisine de Gwen » retiré.
- Gwen : chute à deux-points, triade « titre, étapes, croquis », appel. 404 : « Les recettes, elles… » retiré.

## UI et qualité
- 11 surtitres au-dessus des titres retirés (dont la numérotation « Fiche n° 2/3/4 ») ; règle CSS supprimée, marge des h1 ajustée.
- Glyphe ✓ (ateliers) remplacé par un SVG `currentColor`.
- `--ease-pose` sans rebond : cubic-bezier(.34, 1, .64, 1).
- Liens d'en-tête : zone cliquable de 44 px (pseudo-élément, dessin inchangé). Survol des liens du pied : #2f6317 (AA sur sulfurisé).

## Gardé, et pourquoi
- `cream-palette` (x5) : papier #fbf8f1, palette déclarée dans DESIGN.md.
- Ombre dure du bouton : sert l'état enfoncé au survol (doute entre tell et identité).
- Pastilles des thèmes (Ateliers) : contenu réel, pas des badges ; numéros surlignés, surligneur, ruban, fiches de biais : signatures déclarées.
- Cases « à cocher » de l'accueil : 26 px de haut à 390 px ; les porter à 44 px pousserait le CTA sous le pli.
- Vu en capture, non traité (mise en page) : les numéros des étapes de l'accueil sont étirés sur la largeur de la colonne.

## Faits
- Aucun fait ajouté, retiré ni corrigé.

## Contrôles
- Build et `verifier-livraison.mjs` : OK. Captures 1440 et 390 (accueil, ateliers, Gwen, infos) : rien de cassé ; scrollWidth 390 → 800 → 390 sans débordement ; 0 erreur console.
