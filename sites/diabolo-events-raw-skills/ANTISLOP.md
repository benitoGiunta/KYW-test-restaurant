# Anti-slop · diabolo-events raw-skills (02/01/2027)

## Mesures Impeccable 4.13.20 (dist)
| | total | slop | quality | distincts |
|---|---|---|---|---|
| avant | 31 | 12 | 19 | 20 |
| après | 24 | 6 | 18 | 13 |

## Changements
- UI : 10 surtitres (eyebrows) retirés des 5 pages et de « Entreprises » ; les faits qu'ils portaient passent dans les chapeaux (restaurant éphémère, dès 4 pilotes, entreprises, erreur 404).
- UI : titres du pied et genre des virages en casse de phrase, sans interlettrage ; « Appeler la direction de course » n'utilise plus le style surtitre.
- Texte : question « Allergies ? » retirée ; chutes à deux-points réécrites (Grand Prix, schéma illustratif) ; méta du Grand Prix resserrée ; chapeaux accueil et carte reformulés.
- Qualité : « au circuit » (infos) foncé en #8a1a0f, même famille rouge, pour dépasser 4,5:1 sur le fromage.
- Faux contenu : aucun trouvé. Faits et prix inchangés.

## Signalements gardés
- `cramped-padding` (sections pleine largeur) : faux positif, le retrait est porté par `.cadre` (captures contrôlées).
- `cream-palette` : crème #F3E8D2 de DESIGN.md, palette protégée.
- `italic-serif-display` : « au circuit de Mettet » en Zodiak italique, voix de lecture déclarée.
- Gardés hors détecteur : « À table. Prêts. Raclez. » (accroche du client), P1/P2/P3 et dossards (signatures), capitales de la navigation, des boutons et des titres (signalétique de circuit).

## Contrôles
Build et verifier-livraison OK ; 5 pages à 1440 et 390 : 0 débordement, 0 erreur JS ; CTA d'accueil dans le premier écran (bas à 878/900 et 707/844). Les horaires sous le CTA passent sous le pli à 390.
