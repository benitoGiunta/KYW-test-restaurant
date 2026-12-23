# Anti-slop · brasserie-du-quai · legacy (23/12/2026)

## Mesures (Impeccable 4.13.20, --no-config)
| | total | slop | quality | défauts distincts |
| --- | --- | --- | --- | --- |
| Avant | 24 | 7 | 17 | 3 |
| Après | 14 | 7 | 7 | 2 |

## Changements
- Texte (10 réécritures) : accueil (lieu, cuisine, réseaux), écailler (2), réservation (2), carte (2).
  Retirés : « vue imprenable », « vous accueille », « authentique et variée », « qualité », « chaleureuse et conviviale »,
  « a le plaisir de vous proposer », « préparées avec soin », « à votre disposition ».
- « Saint-Jacques, couleurs d'automne » retiré des réseaux : mention saisonnière vite périmée.
- Qualité : interlignage des noms de plats 1,25 → 1,3 (`.ligne__nom`).
- UI et faux contenu : rien d'autre à retirer. DA inchangée ; captures 1440 et 390 (accueil, écailler) sans débordement.

## Signalements gardés
- `overused-font` Instrument Sans (7) : police protégée par DESIGN.md.
- `cramped-padding` `.nav__banner` (7) : faux positif, texte centré dans un bandeau de 32 px de haut (vu sur capture).
- H1 « Une expérience au fil de l'eau » : accroche du client, reprise du site d'origine (R-37).
- Pastille « en ce moment » (saison en cours) et point de chargement des modules : états réels.
- « 15 € » en chiffre héros : signature déclarée.

## Faits corrigés
Aucun. Horaires, jours du banc et plateaux (45 à 195 €) concordent avec les données.
