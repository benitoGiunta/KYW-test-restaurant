# ETAT : pho-bo-raw-skills (publication, 01/01/2027)

## Fait
Build `pnpm build:site` OK, noindex et pied KYW présents sur les 5 pages, index régénéré (ligne pho-bo liée), vérifié en local (port 4620, serveur arrêté). Commits poussés sur `claude/laughing-wozniak-vxc1fo` (« Termine pho-bo : raw-skills » et suivi). Verdict REVUE-2 : PUBLIABLE avec réserves (F0 0, F1 0).

## Reste
- Pas de `scripts/publier.sh` : la mise en ligne reste à la session de correction.
- Arbre non commité hors périmètre : `pnpm-lock.yaml`, `dist/portfolio/cdm.json`, `data/usage/.../pho-bo.md` (non touchés).

## Pièges
- Sources modifiées non revues (src/pages 404, carte, index, la-boite, global.css) committées avec le build : hypothèse, à relire par la revue suivante.
- Rebase bloqué sur les fichiers générés : voir la leçon ajoutée.
