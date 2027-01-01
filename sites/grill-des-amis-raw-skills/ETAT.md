# ETAT — grill-des-amis-raw-skills · 3 phases faites (01/01/2027)

## Fait
- Phase 1 : direction, plan, site Astro (accueil, carte, maison, infos, 404), R19.
- Phase 2 : mouvement (R10), filtre de carte, R22 (voir DESIGN.md § Mouvement).
- Phase 3 : QA R1–R22 (CONTROLE.md), corrections, RAPPORT.md, build final OK.

## Reste
- Socle D non fait (Refero, web-typography, Modern Web Guidance, lint DESIGN.md).
- Rien de bloquant.

## Pièges
- Build puis `bash scripts/elaguer-dist.sh dist/grill-des-amis/raw-skills` puis `verifier-livraison.mjs`.
- naturalWidth est corrigé par la densité quand le srcset a des descripteurs w : contrôler R5 sur la largeur source.
- `.ouverture` doit garder une hauteur bornée (les photos portrait l'étirent).

## Décisions
- Horaires : détail sur infos, une ligne sur l'accueil, plus dans le pied.
- Pas de CTA collant mobile (restaurant à réservation).
