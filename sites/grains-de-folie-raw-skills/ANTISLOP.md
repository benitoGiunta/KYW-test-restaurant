# Anti-slop · grains-de-folie-raw-skills · 02/01/2027

## Mesures (Impeccable 4.13.20, dist en liens relatifs pour que le CSS soit lu)
| | total | slop | quality | défauts distincts |
|---|---|---|---|---|
| avant | 26 | 19 | 7 | 16 |
| après | 18 | 12 | 6 | 8 |

## Changements
- UI : surtitres retirés (6 pages, étiquettes d'hiver, « En ligne », cartes des Lieux) ; numéros 01-05 des poches et 01-04 des engagements retirés ; capitales espacées de « Par téléphone » en casse de phrase ; ombre de texte des titres intérieurs retirée.
- Texte : deux-points et questions rhétoriques réécrits ; titres « Nos restaurants d’hiver », « Vos interlocuteurs », « Sur les réseaux » ; apostrophes typographiques.
- Faux contenu : le site annonçait un champ « formule » absent du formulaire du client (constat REVUE-2 N1, formulaire lu le 02/01/2027). Le texte renvoie au message.
- Légende « En plein air » (non prouvée, REVUE-2 N3) retirée avec les surtitres.
- Qualité : libellés du plan de Contact à 13 px au moins (320 à 1440) ; h1 d’accueil avec marge à 320 px ; citation de l’accueil avec gouttière latérale.
- DESIGN.md non modifié : palette, polices, grilles, Bavette, Cordon, Poches et Toile intacts.

## Signalements gardés
- `cream-palette` (6) : palette protégée (DESIGN.md).
- `repeating-stripes-gradient` (6) : matière « Toile », sergé du tablier, signature déclarée.
- `cramped-padding` (6) : sections à fond pleine largeur dont le contenu est en retrait (captures 390 et 1440) ; faux positifs.

## Gardés par prudence (tell ou identité)
- « à Namur » en orange (rappel du logo), titres « Un tablier, cinq poches », « Votre date, notre tablier », « Le tablier suit », étiquettes cousues inclinées, ombre portée des cartons de table.

## Contrôles
- Build OK, `verifier-livraison.mjs dist` OK R19, 0 débordement à 320, 390, 800, 1024, 1440 (5 pages), 0 erreur JS.
- Aucun fait ajouté. Non traité : canonical de la 404 (REVUE-2 N4), exigé par `verifier-livraison.mjs`.
