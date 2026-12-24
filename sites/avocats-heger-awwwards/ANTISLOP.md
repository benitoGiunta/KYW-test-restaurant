# Anti-slop : avocats-heger, awwwards (24/12/2026, avocat-v1)

## Mesures (impeccable 4.13.20, `dist/avocats-heger/awwwards/`)
| | total | slop | quality | défauts distincts |
|---|---|---|---|---|
| avant | 3 | 0 | 3 | 2 |
| après | 1 | 0 | 1 | 1 |

## Changements (5)
- Texte, accueil : « Cochez ce qui vous ressemble » devient « Cochez ce qui vous arrive ».
- Texte, relevé du constat : « Dites-le simplement au téléphone » devient « Dites-le au téléphone ».
- Texte, honoraires : chute à deux-points coupée en deux phrases (pacte de quota litis, sens inchangé).
- Qualité : `.m` passe d'un interligne 1,2 à 1,3 (`tight-leading`, secrétariat et adresse).
- Aucun changement de palette, police, mise en page, concept ou fait.

## Contrôle
Rebuild OK ; 1440 et 390, 5 pages : aucun débordement, aucune erreur console, cochage et relevé OK. Seul texte sous 13 px : pied KYW (12 px, `packages/`, hors périmètre).

## Gardés
- `cramped-padding` sur la liste `.index` : faux positif (texte centré, 10 à 11 px sous le filet, mesuré).
- A / B, numéros des cases et des matières : concept du constat.
- Flèche de l'index : rôle de survol déclaré dans DESIGN.md.
- « Qui prend la plume », « Après la case cochée », 404 « Cette case n'est pas au constat » : voix du concept (stylo, cases) ; doute, donc gardés.
- Puces des sous-matières (`matieres`) : contenu réel, partie de la mise en page.
- Texte du cabinet (« Que ce soit… », « conseille vivement ») et mise en garde du formulaire (imposée) : inchangés.

## À signaler (non modifié)
- « Les personnes morales peuvent la déduire » (phrase du cabinet) est trop large : seuls les assujettis déduisent la TVA (REVUE-3, F3-4).
