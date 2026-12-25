# Correction 1 — lydie-potelle / portfolio (25/12/2026)

Anti-slop : avant 1/1 → après 1/1 (Impeccable 4.13.20)

| id | catégorie | décision | changement | preuve |
|---|---|---|---|---|
| P1 | deontologie (bloquant) | corrige | src/data/site.ts : « avocate du barreau de Namur » devient « avocate du Barreau de Namur-Dinant » (libellé de l'annuaire, § 3) | data/review/lydie-potelle/captures/portfolio-01.webp ; grep sur dist |

Contrôles après build : scan brouillon 0 libellé ; contrôle métier 0 ALERTE ; aucun « 0754 » dans le HTML ; aucun superlatif sur le cabinet relevé dans le texte des pages.

Signalements non corrigés (faux positifs) :
- contrôle des bords, 12 défauts : les deux liens de la barre d'appel mobile (6 pages) sont en pleine largeur par dessin ; leur texte reste loin du bord sur les planches.
- Impeccable low-contrast « :hover » : déjà vérifié dans ANTISLOP.md.
- § 9 du contrôle métier : « experts » (expertises médicales) et « spécialisée » (intitulés de diplômes).

a_verifier (cabinet) : libellé « Barreau de Namur-Dinant » ; diplômes repris de la page équipe de Derenne & Associés ; année d'inscription 2020 ; TVA de la SRL ; cabinet de Chimay toujours actif.
