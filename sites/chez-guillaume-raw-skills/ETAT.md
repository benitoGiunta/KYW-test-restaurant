# ETAT — publication chez-guillaume / raw-skills (phase test)

Fait :
- Build `sites/chez-guillaume-raw-skills` OK (5 pages), noindex, pied KYW et mention « Maquette KYW » présents.
- `node scripts/index.mjs` OK, `dist/index.html` contient `/chez-guillaume/raw-skills/`.
- Commit `308305883` « Termine Chez Guillaume : raw-skills » (dist/chez-guillaume/raw-skills + dist/index.html) poussé sur `claude/laughing-wozniak-vxc1fo`.
- Vérification locale (serve.mjs port 4620, PID 1882 arrêté) : footer et lien index présents.

Reste :
- Aucune publication sur la branche `publication` (phase de test, correction du restaurant pas encore faite).

Pièges :
- Arbre de travail sale avant la session (data/suivi.html, dist/suivi/index.html, dist/portfolio/cdm.json, sites/chez-guillaume-raw-skills/src…). `git pull --rebase --autostash` a réappliqué l'autostash en conflit : le stash `stash@{0}` (autostash) contient ces modifications, et data/suivi.html et dist/suivi/index.html sont en état UU. Non résolu volontairement : à trancher par le propriétaire.
