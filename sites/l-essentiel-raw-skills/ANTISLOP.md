# ANTISLOP · l-essentiel-raw-skills (passe du 01/01/2027)

## Mesure Impeccable 4.13.20 (`detect --json --no-config dist/l-essentiel/raw-skills/`)
| | total | slop | quality | distincts |
|---|---|---|---|---|
| avant | 27 | 19 | 8 | 17 |
| après | 15 | 11 | 4 | 6 |

## Changements
- Surtitres : 9 retirés au-dessus des titres (accueil, carte, maison, infos, 404) ; « carte d'hiver » et « chambres d'hôtes » reportés dans les h2.
- Casse : `.etiquette`, `.services` en casse de phrase, sans interlettrage ; `cite` sans interlettrage.
- Texte : « Les quatre formules », « Les salles », « Horaires », « Réserver ou nous écrire », « Voir les salles et les chambres » ; paragraphe d'accueil de la maison et légende de l'arche réécrits sans « signe » ni fragment ; méta-descriptions sans chute à deux-points.
- Qualité : interlignage des citations et des noms de plats relevé ; U+00A0 avant « : » « ; » et « € » dans les données ; `/infos/` en bandeau recadré pour garder l'arche (`object-position: 50% 40%`, F3-6).
- Faux contenu : aucun relevé. Faits (prix, horaires, plats, distinctions) inchangés. Palette, polices, mise en page, concept et signatures inchangés.

## Signalements gardés
- `codex-grid-background` (6) : appareillage de brique, signature déclarée (DESIGN.md, principe 4).
- `cream-palette` (5) : chaux relevée sur le lieu, palette protégée.
- `cramped-padding` (2) : tableau des horaires (cellules avec leur propre retrait) et scène d'accueil à fond perdu ; rien de collé sur les captures.
- `tiny-text` 6,72 px : faux positif présumé (0,42 em du h1 sous clamp) ; au navigateur aucun texte sous 13 px (390, 834, 1440).
- `tight-leading` 1,20 : gardé (interlignage de titrage ou de bouton).
- Flèches SVG `Fleche` des liens et boutons : SVG inline utiles, gardées.

## Contrôles
Build et `verifier-livraison.mjs` OK ; 5 pages sans débordement à 390 → 800 → 390 ; captures 390, 1440 (4 pages) et 834 : site reconnaissable.

## Restes (hors passe)
- F3-5 : à 834 × 1112 l'enseigne reste coupée (un autre `object-position` la passe sous la plaque titre : essai annulé).
- Apostrophes droites et typographiques encore mélangées (F3-2, en partie).
- DESIGN.md dit « Étiquettes en capitales espacées » : à mettre à jour à la prochaine révision.
