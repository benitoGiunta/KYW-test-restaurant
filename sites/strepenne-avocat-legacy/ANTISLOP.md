# ANTISLOP · strepenne-avocat · legacy (25/12/2026)

## Mesure Impeccable 4.13.20 (dist/strepenne-avocat/legacy/)

| | total | slop | quality | défauts distincts |
|---|---|---|---|---|
| avant | 3 | 3 | 0 | 1 |
| après | 3 | 3 | 0 | 1 |

## Changements

Aucun. Fichiers de `src/` touchés : aucun. Faux contenu retiré : aucun. Faits corrigés : aucun.

| fichier | avant (mot pour mot) | après |
|---|---|---|
| (aucun texte réécrit) | | |

## Signalement gardé

- `overused-font` Montserrat (1 défaut, 3 pages) : police du cabinet, déclarée dans DESIGN.md (DA protégée).

## Gardé après passe manuelle

- Slogan, citation à la première personne (« leur pérennité et leur développement ») : texte du cabinet (R-37).
- « Matières préférentielles » : terme de la fiche annuaire de Laurent Strepenne (ALERTE du contrôle métier jugée, attendue).
- Ligne « Laurent Strepenne, avocat fiscaliste » au-dessus du h1 : identifie le cabinet, sans capitales ni pastille.
- Colonne grise au logo : signature déclarée ; déroulé unique de 900 ms, coupé en mouvement réduit.

## Contrôles

- Boucles (`ticker`, `repeat: -1`, `wrap(`, `setInterval`, `infinite`) et flèches : 0 dans `src/`.
- Après 5 s : 0 animation en cours, 0 débordement (accueil et mentions, 1440 et 390) ; captures sans rien de cassé.
- Rebuild : `dist/` identique au commit. Contrôle métier après build : aucune ALERTE nouvelle. Non commité.
