# ETAT · de-vous-a-nous-raw-skills · publication (phase test)

## Fait
- Build de contrôle OK (`scripts/q.sh pub-build node scripts/build-site.mjs sites/de-vous-a-nous-raw-skills`), index régénéré (`scripts/index.mjs`).
- Vérification locale (serveur sur port 4620, PID tué) : footer KYW présent sur `/de-vous-a-nous/raw-skills/`, lien présent dans l'index.
- Commit `Termine de-vous-a-nous : raw-skills` poussé sur `claude/laughing-wozniak-vxc1fo` (pas de push sur « publication »).

## Reste / pièges
- REVUE-3 : PUBLIABLE avec 1 F2 (image de partage périmée) à corriger avant diffusion du lien.
- `git pull --rebase` a conflit sur les fichiers générés (`data/suivi.html`, `dist/index.html`, `dist/suivi/index.html`) : résolu en reprenant la version distante puis en relançant `scripts/index.mjs`.
- Un autostash de travail non commité reste dans `git stash` (stash@{0}) : il contient des modifications d'autres restaurants/fichiers ; à restaurer avec prudence (conflit sur `dist/portfolio/cdm.json`).
