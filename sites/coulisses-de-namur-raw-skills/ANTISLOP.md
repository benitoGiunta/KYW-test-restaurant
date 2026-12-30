# Anti-slop — coulisses-de-namur · raw-skills (30/12/2026)

## Mesures (impeccable 4.13.20 sur dist/)
| | total | slop | quality | distincts |
|---|---|---|---|---|
| avant | 12 | 12 | 0 | 8 |
| après | 5 | 5 | 0 | 1 |

## Texte (16 réécritures, dont 3 méta-descriptions)
- Accueil : chapeau sans chute à deux-points (la rue y est reprise de l'eyebrow retiré), « Quatre plats à l'ardoise », « Avis publiés sur Resto.be » (la citation ne répète plus la source), question rhétorique du chevalet retirée.
- Carte : h1 « La carte des Coulisses », chapeau sans redite, note de la cave en phrase complète.
- Venir, Les coulisses, 404 : titres-slogans remplacés par des titres factuels ; « erreur 404 » passe dans la phrase.

## UI
- 7 eyebrows retirés au-dessus des titres, et 3 surtitres de chevalet (« Entracte », « Votre bouteille », « Avant le lever de rideau »).
- `.etiquette` en casse de phrase (plus de capitales espacées). Titre des avis et groupes de formules au niveau « sous-titre » du DESIGN.md (flat-type-hierarchy réglé).
- Flèches déjà en SVG, aucune boucle : rien à changer.

## Gardé
- `cream-palette` (5, un par page) : palette lin du DESIGN.md.
- Numérotation « Acte I à III » et I, II, III des listes : signature déclarée.
- « Effacée de l'ardoise » (404) : jeu sur le concept.

## Contrôles
- Build OK, `verifier-livraison.mjs` OK. Les 5 pages à 1440 et 390 : aucun débordement, aucun texte sous 13 px (hors pied KYW, non mesuré).
- Aucun fait ajouté. « 9,1/10, 407 avis » vérifié dans dossier.md. « En ce moment » (non vérifiable) retiré.
