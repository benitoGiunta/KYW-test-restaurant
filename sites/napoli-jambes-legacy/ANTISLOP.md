# Anti-slop : napoli-jambes legacy (23/12/2026)

## Mesures (Impeccable 4.13.20)
- Avant : 8 signalements, dont 5 slop, 3 défauts distincts.
- Après : 6 signalements, dont 5 slop, 2 défauts distincts.

## Changements
- Accueil : titre « Ce qu’en disent les clients » → « Avis des clients ».
- Bande comptoir : la phrase sur la livraison est attribuée aux avis (« Des avis de clients citent… »).
- 404 : texte sans impératif double, boutons « Retour à l’accueil » et « Voir la carte ».
- Ombre dure décorative du puits d’adresse retirée (jeton `--shadow-card` supprimé, DESIGN.md à jour).

## Gardés
- `cream-palette` (5) : palette protégée (Solstice).
- `cramped-padding` sur la bande comptoir : faux positif, le retrait est porté par les trois colonnes (`--space-lg`).
- Bande comptoir en trois colonnes, pointillés nom/prix (signature), filet doré tracé une fois, avis mot pour mot.
- Texte < 13 px dans le pied KYW (`packages/kyw-footer`, hors périmètre).

## Faits
- Aucune correction. Horaires conformes à donnees.json (site client /contact).
- À vérifier avec le restaurant : téléphone (annuaires tiers, absent du site client) ; horaires (annuaires divergents).
