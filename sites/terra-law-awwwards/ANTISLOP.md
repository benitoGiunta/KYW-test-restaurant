# Anti-slop · Terra Law awwwards (24/12/2026)

## Mesures (impeccable 4.13.20, `--no-config`, dist/)
| | total | slop | quality | distincts |
|---|---|---|---|---|
| avant | 9 | 0 | 9 | 3 |
| après | 6 | 0 | 6 | 1 |

## Changements
- Texte : page Matières, chute à deux-points réécrite (« Les situations traitées et les avocats de chaque matière. ») ; rendez-vous, « elle est gratuite » devient « cette aide est gratuite » (antécédent flou, F3-5).
- UI : interlignage du chapeau 1,15 à 1,3 et de l'index des matières 1,1 à 1,3 (`site.css`).
- Qualité : 404 au téléphone, le titre ne chevauche plus le trait (F3-1, décalage gardé au bureau) ; écart de l'index réduit sous 22rem (F3-8).
- Faux contenu : aucun trouvé. Faits, palette, polices, mise en page et concept inchangés.

## Signalements gardés
- `low-contrast` « :hover 1.1:1 » (6, un par page) : faux positif. Le texte blanc est posé sur le remplissage orange en `linear-gradient` (blanc sur #b23a0a, 6,0:1) ; vérifié au navigateur (`background-size` 100 % au survol).

## Contrôles
- Mouvement de repos (`gsap.ticker`, `alignement.ts`) : relevé unique de 2,4 à 5 s après la dernière interaction, puis immobile (mesuré : `--by` 0 et `--v` 0 à 6 s et 9 s). Pas de `repeat: -1` ni de `setInterval` ; l'autre ticker pilote Lenis (défilement).
- 320, 390, 1024, 1440 (accueil, matières, rendez-vous, 404) : aucun débordement ; premier numéro dans l'écran (320×640 compris).
- Contrôle métier : aucune ALERTE ; « Expertise » est une situation listée par le cabinet.
