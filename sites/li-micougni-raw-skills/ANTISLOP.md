# ANTISLOP · li-micougni · raw-skills (01/01/2027)

## Impeccable 4.13.20 (`detect --json --no-config dist/li-micougni/raw-skills/`)
| | total | slop | quality | défauts distincts |
|---|---|---|---|---|
| avant | 18 | 12 | 6 | 10 |
| après | 11 | 5 | 6 | 3 |

## Texte (12 réécritures)
- « Passionnés de l'horeca » et doublet « conviviale / chaleureuse » retirés (chapeaux, méta, salle).
- Chutes à deux-points reformulées (menus, privatisation, renvoi vers la carte).
- Question rhétorique « Une ardoise pour deux ? » : « Les ardoises sont pour deux ». « La salle et la cour vous attendent » : « La salle et la cour ».
- Répétition « toute l'année » retirée du paragraphe terrasse (le titre le dit).

## UI et qualité
- 8 surtitres retirés (accueil, carte, la maison, infos, 404). Les faits qu'ils portaient seuls (Rue des Brasseurs, ouverture 2026, produits locaux et fait maison, erreur 404) sont reportés dans les chapeaux.
- Capitales espacées supprimées (devise, titres du pied) : casse de phrase.
- Focus clavier : contour brique sur fond crème (l'orange y était sous 3:1) ; orange conservé sur ardoise.
- Arc du héros mobile remonté : sans le surtitre il barrait le chapeau.
- Faux contenu : aucun trouvé. Faits, prix et horaires inchangés.

## Contrôles
Build OK, `verifier-livraison.mjs` OK, captures 1440 et 390 des 4 pages relues, 390 → 800 → 390 sans débordement.

## Signalements gardés (3 distincts)
- `cream-palette` (x5) : crème de la palette protégée (DESIGN.md).
- `organic-clip-path` (x5) : bord brut de l'ardoise, composant déclaré.
- `tight-leading` 1,08 : citation-devise composée en titre display (jusqu'à 80 px).
Gardé en cas de doute : Flèches SVG de CTA et de lien externe, trois traits, arches, arc gravé, ombre du h1 sur photo (lisibilité).
