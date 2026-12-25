# Correction : Helius Avocats, awwwards (25/12/2026)

Anti-slop : avant 2/2 → après 2/2 (Impeccable 4.13.20)

Les deux signalements restants sont ceux que `ANTISLOP.md` déclare gardés (`tight-leading` de titre, `flat-type-hierarchy` faux positif).

| id | catégorie | décision | changement | preuve |
|---|---|---|---|---|
| A2 | langue (mineur) | corrige | « aides d'état » → « aides d'État » (4 occurrences, `src/data/site.ts`) | `.shots-a4-apres-helius-avocats-awwwards/planche.png` (regardée puis supprimée), grep `dist/` : 4 |
| A3 | langue (mineur) | corrige | « en terme de temps » → « en termes de temps » (`src/pages/rendez-vous.astro`) | même planche |

## Contrôles
- Build : passe. Scan brouillon : 0 libellé. Contrôle métier : 0 ALERTE ; ligne « § 9 » sur « frais d'expert » (débours), faux positif.
- Mesures Playwright à 320, 360, 390, 768, 900, 1024, 1100 et 1280 px : aucun débordement, téléphone et adresse dans l'en-tête, aucun texte sous 17 px, ancre des matières sous l'en-tête, Maj+Tab sans focus masqué, aucun stockage, formulaire désactivé sans JavaScript.

## À vérifier avec le cabinet
- Barreau « Namur-Dinant » (libellé de l'annuaire) ; les fiches de l'annuaire portent encore les cabinets individuels.
- Politique de vie privée du 01/07/2024 nommant Gilles Vandermeeren avec le numéro de la SRL créée en 2026.
- « et nos relations » retiré du bloc Consultance, phrase sur la réforme du livre 3 du Code civil absente du bloc Droit immobilier (révisions antérieures).
- Photo de la page Rendez-vous : pile de dossiers sans texte lisible.
