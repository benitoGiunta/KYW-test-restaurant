# Anti-slop · andre-ghesquiere-legacy (avocat v2, 24/12/2026)

## Mesure Impeccable 4.13.20 (`--no-config`, dist)
| | total | slop | quality | défauts distincts |
|---|---|---|---|---|
| Avant | 3 | 3 | 0 | 1 |
| Après | 3 | 3 | 0 | 1 |

## Changements
- Texte : biographie de Me Ghesquiere, « Il est passionné par » devient « Il s’intéresse particulièrement au » (mêmes trois matières ; source : `donnees.json`, `avocats[1].bio`).
- UI, faux contenu, qualité : rien à retirer. Pas de surtitre, capitales espacées, flèche, numérotation, lueur, formulaire ni avis.
- Mouvement : aucune boucle (`ticker`, `repeat: -1`, `wrap`, `setInterval`, `requestAnimationFrame`, `infinite` absents de `src/`).

## Gardé
- `cream-palette` (3 pages, même défaut) : papier `oklch(97% 0.007 86)` du DESIGN.md, palette protégée.
- Présentation du cabinet (« dans le respect, l’écoute et la transparence ») : texte du client, sa voix (R-37).
- Pied KYW à 12 px : paquet commun `packages/kyw-footer`, hors site.

## Contrôles
- Build réussi ; contrôle métier sans ligne ALERTE.
- Captures 1440 et 390 de l’accueil et des Mentions : mise en page inchangée, aucun débordement, aucun texte du site sous 17 px.

## Hors périmètre, resté ouvert
- F3 de `REVUE-1.md`, dont R2 : le marqueur « aujourd’hui » ignore les jours fériés (il désignera les heures de semaine le 25/12).
