# Anti-slop · zorba-jambes · raw-skills (02/01/2027)

Impeccable 4.13.20 sur dist/zorba-jambes/raw-skills/ : total 49 → 47, slop 36 → 34, défauts distincts 14 → 12.

## Texte (11 réécritures, aucun fait ajouté ni retiré)
- Chutes et titres à deux-points : phrase du héros, légende de l'assiette, méta de l'accueil, titre et méta de la maison, 404.
- Formules : « Un appel, et la table est à vous » et « un appel suffit » remplacés par la consigne de réservation.
- Triade de la maison reformulée (« entreprise familiale », « cuisine grecque traditionnelle » : donnees.json).
- Vedette de la carte : phrase complète à la place de « Pour goûter un peu de tout : … ».

## UI
- 4 surtitres retirés (« Restaurant grec · Jambes », « Depuis 1972 », « Spécialité de la maison », « Erreur 404 ») ; l'information passe dans le texte. CSS mort supprimé.

## Gardé
- `dark-glow` : halo néon, signature de DESIGN.md (Enseigne, Tube).
- `cream-palette` : crème de la palette protégée.
- `cramped-padding` : sections à fond perdu dont le retrait est porté par `.enveloppe` (faux positif, vu en capture).
- `flat-type-hierarchy` : h2 15 px = libellé « Les familles » de l'index ; échelle protégée.
- Capitales espacées : Syncopate, voix « étiquette » déclarée (flyer). Flèches : déjà en SVG.

## Contrôles
- Build OK ; captures 1440 et 390 (accueil, carte, maison ; infos en 1440) : même direction, CTA dans 390×844.
- `scrollWidth` : 0 débordement en 1440 et 390 sur 5 pages (mouvement réduit). À 800 px, 1 px pendant l'animation d'entrée de la photo (`scale` 1,0017), non modifié.
