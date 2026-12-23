# Anti-slop : Le Servais, portfolio

## Mesure (Impeccable 4.13.20)
| | total | slop | quality | distincts |
|---|---|---|---|---|
| Avant | 3 | 3 | 0 | 1 |
| Après | 3 | 3 | 0 | 1 |

## Changements
- Texte (14 réécritures) : accueil, maison, groupes, réservation, 404, deux méta-descriptions, baseline.
- UI : 5 surtitres retirés au-dessus de titres (la date d'ouverture passe dans le chapô de « La maison »), pastille des libellés retirée.
- UI : flèche décorative retirée (lien souligné), pulsation du disque limitée à 2 cycles.
- Faux contenu : formulaire de réservation étiqueté (champs non transmis) ; avis présenté comme « le seul relevé ».
- Qualité : texte de 10 à 12 px passé à 13 px (`--t-xs`, frise mobile), contour de focus rétabli sur les champs.

## Gardés
- `cream-palette` (3 pages) : ivoire du « ciel du jour » déclaré dans DESIGN.md.
- Texte en anneau des médaillons, frise, disque soleil, heures géantes : signatures du gabarit « Journée ».
- Libellés « Horaires » et « Horaires de la semaine » : ils nomment un bloc, sans titre dessous.

## Faits
- Aucun fait corrigé. « Dès 4,80 € les 25 cl » (Duvel) reprend la carte de `site.ts`.

## Vérification
- Build ; 7 pages à 1440 et 390 : aucun débordement, aucun texte HTML sous 13 px, aucune erreur JS ; captures relues (accueil, réservation, maison).
