# Anti-slop · eau-vive-profondeville · raw-skills (02/01/2027)

## Mesures Impeccable 4.13.20 (dist/, --no-config)
| | total | slop | quality | défauts distincts |
|---|---|---|---|---|
| avant | 30 | 15 | 15 | 9 |
| après | 30 | 15 | 15 | 9 |
Chiffres inchangés : les signalements restants relèvent de la DA ou sont des faux positifs.

## Changements
- Texte (9) : accueil, titres « Trois plats à la carte », « Les salles et la terrasse », « Réserver une table au moulin » et chapeau des plats ;
  maison, h1 « Pierre et Anne Résimont, au moulin » (ex-triade), chapeau sans deux-points ni triade (voix du client gardée),
  « Autres formules », « Où dormir », « Réserver un repas au moulin ».
- UI : capitales espacées retirées (distinction du héros, en-tête du tableau des horaires, règle `.surtitre` inutilisée).
- Faits : « Dormir sur place » devient « Où dormir » (Medissey est à Bois-de-Villers, source : dossier.md).
- Faux contenu : aucun trouvé.

## Contrôles
- Build OK (R19, 5 pages). Accueil, maison, infos, carte à 1440 et 390 : aucun débordement horizontal.
- Texte lichen : aucun cas sous 4,5:1 (script navigateur, fonds dégradés approchés par la teinte mousse). Accueil et maison relus sur captures.

## Signalements gardés
- `cream-palette` (écume) et `overused-font` (Instrument Serif) : palette et police protégées.
- `repeating-stripes-gradient` : la strie est la matière déclarée dans DESIGN.md.
- `low-contrast` #a3a681 sur #eeeee2 : faux positif, le texte lichen est posé sur fond ink ou mousse.
- `cramped-padding` (scene, section, pied) : sections à fond perdu, le retrait est porté par `.wrap`.
- Gardés comme identité : « Une table au fil de l'eau vive », « Les menus, marche après marche », 404 « partie au fil de l'eau »,
  flèches SVG des CTA (décision du 30/12/2026).
