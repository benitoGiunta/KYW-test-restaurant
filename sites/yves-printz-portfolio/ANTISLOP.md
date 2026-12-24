# Anti-slop, yves-printz portfolio (24/12/2026)

## Mesures (impeccable 4.13.20, --no-config)
| | total | slop | quality | défauts distincts |
|---|---|---|---|---|
| avant | 79 | 39 | 40 | 6 |
| après | 77 | 38 | 39 | 4 |

## Changements
- Texte : « Les honoraires, noir sur blanc » devient « Les honoraires publiés par le cabinet » ; « Les matières derrière les
  situations » devient « Les six matières du cabinet » ; « Tourner encore » devient « Autres situations » ; « Voir sur une
  carte » devient « Voir l'adresse sur OpenStreetMap ».
- UI : surtitre « Situation n sur 24 » retiré des pages situation (le compteur reste sur la roue) ; oscillation de la
  roue au repos limitée à une fois (elle bouclait toutes les 6 s) ; interligne des crans 1,2 à 1,3 ; arrondi retiré
  du soulignement de la page courante dans la navigation.
- Faux contenu : aucun trouvé. Faits corrigés : aucun.

## Signalements gardés
- `repeating-stripes-gradient` (38) : graduations de la roue, signature du gabarit (DA).
- `cramped-padding` (39) : faux positif ; le `.wrap` est en retrait de 96 px à 1440 et de 16 px à 390 (mesuré au navigateur).

## Gardés aussi (identité ou voix du cabinet)
- Textes repris du cabinet mot pour mot, même « à vos côtés » et « à visage humain ».
- « Qu'est-ce qui vous arrive ? » (concept), « Erreur 404 », numéros des étapes (suite réelle).
- Liens de titres des cartes matières à interligne de titre.

## Hors périmètre (REVUE-2, non traités)
- F3-a (lien « Voir toutes les situations » coupé à 1440 x 900), F3-b (deux phrases sans antécédent).

## Contrôle
Build OK ; captures 1440 et 390 (accueil, situation, matières, contact) : aucun débordement, aucune erreur JS.
