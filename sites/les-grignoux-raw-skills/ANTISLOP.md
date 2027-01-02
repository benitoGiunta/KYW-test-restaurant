# ANTISLOP · les-grignoux · raw-skills (02/01/2027)

## Mesures Impeccable 4.13.20 (`--no-config`, dist)
| | total | slop | quality | défauts distincts |
|---|---|---|---|---|
| avant | 31 | 11 | 20 | 16 |
| après | 22 | 9 | 13 | 13 |

## Texte (18 retouches)
- 5 surtitres retirés (accueil x2, La maison, Infos, Carte). « asbl » repris dans le chapô de La maison, « sans réserver » dans la section d'accès. « Tous les jours » et « Tarifs en vigueur », non garantis par le dossier, ne sont pas repris.
- « Au cœur de Liège », « Une question ? Un coup de fil », « Votre choix est fait ? », « Prochaine séance : la vôtre » et deux chutes à deux-points réécrits.
- 404 : chute « La salle, elle… » retirée, apostrophe de la méta corrigée.
- Phrase terrasse et wifi raccourcie sur l'accueil (F3 de REVUE-2) ; version complète gardée sur La maison.

## UI et qualité
- Libellés du tableau d'horaires en casse de phrase. Interligne des noms du générique porté de 1,25 à 1,3. CSS `.surtitre` supprimé.
- Aucune icône Unicode, boucle ni faux contenu trouvé.

## Gardés
- `dark-glow` (9) : halo lime de l'Écran, signature déclarée dans DESIGN.md.
- `cramped-padding` (10) : faux positif, le retrait est porté par `.enveloppe` à l'intérieur des sections (vu en capture).
- `tight-leading` 1,02 (3) : noms des plats signatures en corps d'affiche (28 à 56 px).
- Talons de tickets en capitales espacées (billet), titres en métaphore de séance, lettres sautées, mot en lime : concept et signatures.

## Contrôles
- Build OK, dist élagué, `verifier-livraison.mjs` : OK R19.
- 5 pages à 1440 et 390 : aucun débordement, h1 sous 500 px sur les pages intérieures. Planches accueil, carte, La maison et Infos relues.
- Aucun fait modifié. Non traités (hors anti-slop, REVUE-2) : index de la carte désynchronisé, panoramas étroits à 1440.
- Aucun commit.
