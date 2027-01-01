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

## Publication (agent publication, 01/01/2027)
- Variante raw-skills publiée : REVUE-2 PUBLIABLE (0 F0, 0 F1). Build `sites/pepite-raw-skills` OK, elaguer-dist et verifier-livraison OK (R19), `dist/pepite/raw-skills/` et `dist/index.html` régénérés.
- Commit `Termine pepite : raw-skills`, poussé sur `claude/laughing-wozniak-vxc1fo`. Vérification locale (port 4620, arrêté) : footer présent, lien dans l'index.
- Non commités (hors périmètre, travail d'une autre session) : `data/restaurants/pepite/*` (ETAT, donnees, dossier, photos/index.json) et `pnpm-lock.yaml` modifiés.
- Piège : pull --rebase avec arbre sale = autostash qui conflit au pop ; `dist/index.html`, `data/suivi.html`, `dist/suivi/index.html` se régénèrent (scripts/index.mjs) après résolution.
