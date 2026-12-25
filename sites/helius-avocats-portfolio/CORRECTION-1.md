Anti-slop : avant 0/0 → après 0/0 (Impeccable 4.13.20)

# Correction : helius-avocats, portfolio (25/12/2026)

6 pages cibles vues en 1440 et 390. Aucun problème avéré, aucune modification de `src/` ni de `dist/`.

| id | catégorie | décision | changement | preuve |
|---|---|---|---|---|
| (aucun) | | | | `data/review/helius-avocats/portfolio.json` |

## Alertes écartées (faux positifs)
- « Matières préférentielles » (Me Vandermeeren) : la fiche de l'annuaire AVOCATS.BE, relue le 25/12/2026, porte « Matière préférentielle » pour les cinq matières listées, et elles seules. Me Ramaekers garde « Matières ».
- Contrôle des bords (6 défauts à 390 px) : liens du menu `<details>` fermé, non affichés (`checkVisibility` faux). Menu ouvert à 390 et 320 px : liens entre 16 et 129 px.
- § 9 « expert » : frais d'expert (débours), « expertises » et « expertise » de la source. « % » de la page Contact : hors texte affiché.
- Maj+Tab : le lien d'évitement (z-index 99) passe au-dessus de l'en-tête (50).

## a_verifier (déjà au dossier)
- Politique de vie privée du cabinet : elle désigne Gilles Vandermeeren responsable du traitement, avec le numéro BCE de la SRL.
