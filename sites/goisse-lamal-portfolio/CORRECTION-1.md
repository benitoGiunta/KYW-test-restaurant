Anti-slop : avant 0/0 → après 0/0 (Impeccable 4.13.20)

# Correction 1, goisse-lamal / portfolio (24/12/2026)

Aucun problème avéré : aucune modification du code ni de `dist/`, pas de nouveau build.

| id | catégorie | décision corrige/refuse/impossible | changement | preuve |
|----|-----------|------------------------------------|------------|--------|
| (aucun) | | | | `data/review/goisse-lamal/portfolio.json` |

## Contrôles
- Planches des 6 pages cibles lues (desktop et mobile) ; scan brouillon : 0 libellé.
- Contrôle métier : aucune ALERTE. Grep § 9 : « expert(ise)s » de la procédure et « 3% » d'une URL LinkedIn encodée, faux positifs.
- Bords (9 signalements), faux positifs : liens du menu `<details>` fermé et `span.sr` réservés aux lecteurs d'écran. Menu ouvert vérifié à 390 px (liens 32 à 358 px), aussi mesuré à 320 et 360.
- De 320 à 1280 px : téléphone au premier écran, adresse sur l'accueil, pas de débordement, pas de texte sous 17 px.
- Formulaire sans JavaScript : `post` vers `mailto:`, bouton désactivé, `noscript` présent.
- Couples avocat / matière et aide juridique conformes à `donnees.json`.

## À vérifier avec le cabinet (`a_verifier`)
- La page Honoraires ne reprend pas les conditions de paiement de la page source (intérêts de 5 %, 25 € de frais administratifs après mise en demeure, clause pénale de 10 %).
