# Passe anti-slop (avocat v2), davreux-avocats, portfolio, 24/12/2026

## Mesure Impeccable 4.13.20 (dist)
| | total | slop | quality | défauts distincts |
|---|---|---|---|---|
| avant | 66 | 33 | 33 | 5 |
| après | 65 | 32 | 33 | 4 |

## Changements (`src/styles/base.css`)
- Index des matières de l'accueil : flèche décorative `content: '\2192'` retirée (et son glissement au survol) ;
  les liens sont désormais soulignés d'un filet de 1 px, le remplissage d'encre au survol est conservé.
- Navigation : arrondi retiré des liens de l'en-tête (le trait de 3 px de la page courante s'incurvait).
- Texte : aucune réécriture (ni formule creuse, ni question à une personne en difficulté, ni note de travail relevées ;
  les phrases de présentation sont celles de THALES). « Quelle matière ? » est une question neutre d'orientation.
- Faux contenu : aucun. Faits non modifiés.

## Mouvement de repos
grep `gsap.ticker`, `repeat: -1`, `wrap`, `setInterval`, `setTimeout` : aucun mouvement sans interaction. Le ticker
pilote Lenis et le compteur du chargeur (retiré à 100) ; `wrap` calcule l'écart entre crans de la roue.

## Signalements gardés
- `repeating-stripes-gradient` (32) : graduations de la roue (`repeating-conic-gradient`), signature du concept.
- `cramped-padding` (33) : faux positif ; le texte des sections est à 96 px du bord à 1440 et 16 px à 390 (mesuré).

## Contrôles
- Build : 31 pages et 404. Contrôle métier sans ALERTE ; « Expertise immobilière » (§ 9) est une ligne de THALES.
- Accueil, rendez-vous, matières, droit des sociétés à 1440 et 390 : aucun débordement, aucune erreur de page.
