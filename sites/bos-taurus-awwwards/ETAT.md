# ETAT : bos-taurus-awwwards, fin de la phase 3 (QA)

## Fait (phase 1)
Concept « herd-book » (verbe poinçonner), système, contenu réel, 5 pages statiques : voir DESIGN.md.

## Fait (phase 2)
- `src/motion/` : `setup.ts` (transition « coup de poinçon » : disque sang de bœuf depuis le point de clic, puis trou percé au centre), `registre.ts` (pilote : poinçon des boucles du registre, de la 404 et du hero ; boucle pendante du hero au repos, poussée du pointeur), `idle.ts`, `menu.ts` (menu plein écran du téléphone).
- Reveals `data-split` sur les h2 de toutes les pages, `data-reveal` sur les photos hors premier écran ; h1, accroche et photo du hero peints au premier rendu.
- Hovers sous `(hover: hover)` + `:focus-visible` + `:active` ; en-tête opaque ; menu « Menu » sous 720 px.
- Mobile : débordements corrigés à 320, 360, 390 (mot du pied, h1, registre, cartes d'action de la réservation) ; cibles ≥ 24 px, 44 px pour Réserver et Menu.
- Build vert (`scripts/q.sh build pnpm build:site sites/bos-taurus-awwwards`), `pnpm index` relancé. DESIGN.md § Sur-utilisation phase 2 (19 à 47) avec preuves.

## Fait (phase 3)
- QA sur preuves : 0 erreur console, 0 requête en échec, pas de débordement, audit 0 FAIL.
- idleMotion corrigé (boucle pendante plus ample), favicon PNG 32 + apple-touch-icon, OG recomposée, `.reg__race` OK à 320 px.
- Build vert, `pnpm index` relancé, RAPPORT.md écrit.
## Reste
- Passe jury avec critique neuf (outil Agent absent ici), OG plus propre, vérifier `keyboard.stuck` sur la carte.
