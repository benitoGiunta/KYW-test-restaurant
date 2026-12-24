# ETAT, phase 3 (construction-3) : terminé

## Fait
- Phases 1 et 2 (site, mouvement), QA phase 3 et corrections : voir RAPPORT.md.
- Build final, audit 0 FAIL, `pnpm index`.

## Reste (facultatif)
- Critique jury indépendant et seconde passe.

## Pièges
- `pnpm build:site` lit `dist/` ; la 404 racine servie par `serve.mjs` n'est pas celle du site.
- `planche.py` prend le premier argument comme sortie.
