# Anti-slop : zorba-jambes legacy (23/12/2026)

## Mesures (Impeccable 4.13.20, dist)
| | total | slop | quality | distincts |
|---|---|---|---|---|
| Avant | 22 | 16 | 6 | 4 |
| Après | 18 | 16 | 2 | 3 |

## Changements
- Texte (8) : question rhétorique des événements, titre « La carte, en quatre pages », 404, lien Facebook (2), accroche Contact, accroche Plats (doublon de la note de carte), notice du formulaire.
- Formulaire : annoncé « démonstration, rien n'est envoyé » avant la saisie, avec le courriel ; ligne téléphone en doublon retirée.
- Qualité : interlignage des descriptions de l'index (1,0 → 1,45), du téléphone, des boutons et de l'énoncé « La maison » (≥ 1,3).

## Faits corrigés
- « Monsieur et Madame Sopa Ekrem & Fils tiennent la salle et le feu » : rôle au feu non sourcé ; devient « La maison est tenue par… » (donnees.json, `histoire` et `equipe`).
- Carte contrôlée : prix conformes à `donnees.json` ; aucune mention d'allergène ni d'avis ; réservation par téléphone seulement (`reservation`).

## Signalements gardés
- `cream-palette` (8) : parchemin Vellum, palette protégée.
- `repeating-stripes-gradient` (8) : fibre du papier (`.fibre`), matière du thème.
- `tight-leading` (2) : titres display à interligne 1.
- Numéros 01/02 : signature « carte en livre de comptes » (DESIGN.md).
- Mention KYW à 12 px : paquet `packages/kyw-footer`, hors périmètre.

## À signaler
- Le flyer 2023 donne d'autres horaires (11 h 30 à 15 h, 18 h à 23 h) et 6 personnes au maximum par table le soir ; le site garde les horaires du site officiel.
