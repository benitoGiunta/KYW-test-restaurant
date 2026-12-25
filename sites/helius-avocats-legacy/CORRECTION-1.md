# Correction 1 · Helius Avocats · legacy (25/12/2026, avocat-v3)

Anti-slop : avant 0/0 → après 0/0 (Impeccable 4.13.20)

| id | catégorie | décision | changement | preuve |
|---|---|---|---|---|
| P01 | langue (mineur) | corrige | « aides d’état » → « aides d’État » (`src/data/site.ts`, `src/pages/notre-cabinet.astro`) | grep de `dist/` : 0 occurrence de l'ancienne graphie ; capture `.shots-a4-apres-helius-avocats-legacy/planche.png` (notre-cabinet et nos-competences, desktop et mobile, regardée puis supprimée) |

## Signalements jugés, sans correction
- Contrôle métier, 7 « titre en question » : questions neutres de la FAQ et de la vie privée sur des sujets généraux (déontologie, données, blanchiment, honoraires, règlement des conflits, aide juridique). Aucune n'interpelle une personne en difficulté ; « Existe-t-il une aide pour les personnes aux faibles ressources ? » est impersonnelle et à la troisième personne. Permises (§ 2.6).
- « § 9 », « expert » : frais d'expert parmi les débours, « expertises » dans la bio : faux positifs connus.
- Scan brouillon, 2 lignes sur `vie-privee` : texte de la politique du cabinet, repris mot pour mot (« par exemple » compris) : faux positifs.

## A vérifier avec le cabinet (déjà dans `donnees.json`, rien changé sur le site)
- Politique de vie privée datée du 01/07/2024 qui porte le numéro d'une SRL créée le 9 mars 2026.
- Libellé « Barreau de Namur-Dinant » (annuaire) ; fiches de l'annuaire encore aux cabinets individuels.
- « et nos relations » retiré du bloc Consultance.
