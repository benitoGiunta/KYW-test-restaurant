# ETAT : avocat-brion awwwards (après phase 1)

## Fait
- DESIGN.md, `src/data/site.ts`, 6 pages (`/`, matieres, cabinet, rendez-vous, mentions, 404), engine copié (sans GL ni loader), polices, favicon, og.png, build OK.
- Contrôle rapide : hero et CTA visibles à 1440, 1280, 1024, 390 ; pas de débordement à 390 ; aucune erreur console.

## Reste
- Phase 2 : paraphe tracé (`[data-accord]`, `[data-fil]`) via `src/motion/` passé à `start()`, reveals, rideau, hovers ; `::selection` dans l'accent.
- Phase 3 : QA complète, `audit.mjs` (phrases du fil, de la protection juridique et du territoire reprises sur deux pages : WARN possible), RAPPORT.md, vérifier le logo du pied KYW (vide sur la capture pleine page, sans doute chargement différé).

## Décisions et hypothèses
- Adresse : Chaussée de Charleroi 63/002 (BCE, depuis le 01/03/2025) ; le site actuel donne Rue des Quatre Maisons 1. À confirmer par le cabinet.
- Aucune « spécialisation » : « domaines de prédilection ».
- Pas de page honoraires ; seule la protection juridique est mentionnée.
- Photo de Namur : auteur et licence inconnus, à vérifier avant mise en ligne réelle.
- Port 4400 occupé par un autre agent : serveur sur 4473.
