Anti-slop : avant 1/1 → après 1/1 (Impeccable 4.13.20)

# Correction 1 : avocats-heger, awwwards (24/12/2026)

| id | catégorie | décision | changement | preuve |
|---|---|---|---|---|
| P1 | contenu (important) | corrige | Me Bayet retirée de « Obligations professionnelles » (rattachement non écrit dans sa fiche) | `src/data/site.ts` ; `.shots-a4-apres-avocats-heger-awwwards/matieres/planche.png` |
| P2 | brouillon (mineur) | corrige | « Cette maquette ne dépose aucun cookie » devient « Ce site… » | `src/pages/mentions.astro` ; `.shots-a4-apres-avocats-heger-awwwards/mentions/` |
| P3 | contenu (mineur) | refuse | Phrase TVA du cabinet gardée (a_verifier) | `site-actuel/textes/honoraires.txt` l.9 |

## a_verifier
- « Les personnes morales peuvent la déduire » : publié par le cabinet, trop large en droit (seuls les assujettis déduisent).

## Faux positifs
- Scan brouillon, 1 occurrence : « La faute contractuelle ou extra-contractuelle est-elle démontrée ? » est une question juridique du contenu du cabinet, pas un texte d'équipe.
- Contrôle des bords, 12 défauts : les deux liens du pied sont des aplats à fond perdu (demi-largeurs colorées), leur texte est en retrait de la gouttière.
- Impeccable `cramped-padding` sur `.index` : déjà jugé dans ANTISLOP.md.
