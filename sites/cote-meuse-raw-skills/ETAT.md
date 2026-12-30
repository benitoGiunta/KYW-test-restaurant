# ETAT — publication cote-meuse raw-skills (30/12/2026)

Fait : build `sites/cote-meuse-raw-skills` OK (5 pages), `dist/cote-meuse/raw-skills/` régénéré, noindex / kyw-footer / mention « Maquette KYW » vérifiés sur 4 pages, `pnpm index` OK (135 restaurants), commit 132ea1b87 poussé sur `claude/laughing-wozniak-vxc1fo`.

Reste : vérification locale serveur (non faite), pas de publication sur la branche `publication` (interdit à cet agent).

Pièges : arbre de travail sale au départ (dist/, data/suivi.html, pnpm-lock.yaml, sources cote-meuse-raw-skills non commitées). `pull --autostash` a laissé des conflits (data/suivi.html, dist/suivi/index.html, dist/portfolio/cdm.json) et une stash `stash@{0}` à traiter à la main. Les sources modifiées de cote-meuse-raw-skills n'ont pas été commitées par cet agent.
