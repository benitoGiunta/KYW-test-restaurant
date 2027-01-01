# ETAT · pepite-raw-skills (phase 3 sur 3, 01/01/2027)

## Fait
Phases 1 et 2 (direction « la voûte », 5 pages + 404, motion.css). Phase 3 : QA, corrections, CONTROLE.md, RAPPORT.md. Build OK.

## Reste
- Élaguer dist (`scripts/elaguer-dist.sh dist/pepite/raw-skills`) puis verifier-livraison.mjs (R19 : originaux .jpg non référencés).
- Supprimer le dossier temporaire `sites/pepite-raw-skills/dist/`.
- Rien commité ni publié.

## Pièges
- `view()` sur un pseudo-élément hors de sa section : timeline nommée sur la section.
- `--max-photo` (Voute.astro) borne l'affichage des photos (R5).
