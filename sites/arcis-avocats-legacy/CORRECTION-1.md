Anti-slop : avant 7/2 → après 7/2 (Impeccable 4.13.20)

# Correction 1, arcis-avocats / legacy (24/12/2026)

Revue : 0 problème (5 pages sur 5 vues en desktop et mobile). Aucune modification de `src/` ni de `dist/`.

| id | catégorie | décision | changement | preuve |
|---|---|---|---|---|
| aucun | | | | |

## Contrôles
- Build relancé : passe ; `git status` sans écart sur `dist/` et le site (le `dist` commité correspond aux retouches de `src`).
- Contrôle métier sans ALERTE ; les 3 extraits § 9 sont le titre de spécialiste (confirmé par l'annuaire), un titre d'ouvrage et un intitulé de diplôme.
- Scan brouillon : 1 signalement, faux positif (« Le règlement provisoire… », titre d'une publication).
- 320 à 1440 px : aucun débordement, téléphone et adresse au premier écran de l'accueil, aucun texte sous 17 px à 390 px, aucune erreur console ; filtre des matières et menu mobile vérifiés.
- Signalements Impeccable gardés (ANTISLOP.md) : `overused-font` Montserrat, `side-tab` `[data-trait]::before`.

## à_vérifier (sourcé, gardé)
- Me Preumont, matières préférentielles : la fiche suit l'annuaire (biens, social, construction), le résumé de l'accueil suit le site du cabinet (social, entreprises et insolvabilité).
- Barreau : « Namur » (site du cabinet), « Namur-Dinant » (annuaire).
