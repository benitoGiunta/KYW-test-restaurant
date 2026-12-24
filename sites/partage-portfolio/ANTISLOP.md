# ANTISLOP : partage-portfolio (23/12/2026)

## Mesures (Impeccable 4.13.20, dist/partage/portfolio/)
| | total | slop | défauts distincts |
|---|---|---|---|
| avant | 28 | 15 | 14 |
| après | 13 | 0 | 5 |

## Changements
- Texte : « au cœur du » → « dans le » (accroche, titre salle), « lus en un coup d'œil » et fin de la 404 retirés,
  chute à deux-points et « plutôt que » réécrits dans l'histoire, « En savoir plus » → « Voir le bon cadeau ».
- UI : 8 eyebrows retirés (les h2 nomment la section), flèches « → » retirées, libellés en casse de phrase
  (nav, boutons, barre basse, en-têtes de tableau, pastilles). Capitales Cabinet et signature du chef conservées.
- Bandeau d'état fixe (plus de défilement, alors que DESIGN.md le citait comme « idle unique ») ; en mobile, état seul.
- Faux contenu : formulaire de réservation étiqueté « n'envoie pas vos informations ».
- Qualité : --t-xs de 12 à 13 px, nav mobile de 11 à 13 px.

## Signalements gardés
- cramped-padding `.etat` (7) : barre de 32 px à texte centré verticalement, filet 1 px : faux positif.
- cramped-padding `.clair`, `.salle`, `.section` (4) : fonds pleine largeur, contenu en retrait dans `.wrap` : faux positif.
- broken-image (2) : `<img>` de l'aperçu au survol, `src` posé par le JS ; bloc masqué au repos.
- Accroche « l'expérience se vit dans le partage » : slogan du restaurant (R-37).

## Faits
Aucune correction. Voir si la mention « à confirmer » des heures de service doit être affichée (DESIGN.md l'annonce).
