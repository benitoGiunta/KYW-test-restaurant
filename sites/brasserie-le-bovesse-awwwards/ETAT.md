# ETAT : Brasserie Le Bovesse, awwwards, phase 2 sur 3 faite (construction-2)

## Fait (phase 1)
- Concept « La buée », DESIGN.md (checklist 1 à 18), scaffold Astro, engine, contenu réel, 5 pages, favicon, og.png, build OK.

## Fait (phase 2, 11/12/2026)
- Pilote `src/motion/buee.ts` + `src/motion/idle.ts` : la plage essuyée de chaque photo de clients (`[data-verre]`) suit le pointeur, s'éclaircit au défilement, dérive au repos ; écrit `--wx --wy --wr --ouv` sur les seules vitres visibles (IntersectionObserver), une horloge `gsap.ticker`. Le CSS multiplie le rayon par `--ouv` (`.motion .verre--buee { --ouv: .15 }` puis ouverture à l'entrée).
- Intro : la vitre du hero (`data-intro-verre`) s'essuie avec l'intro ; la photo du hero n'a plus de `data-reveal` (LCP).
- Transition (setup.ts) : store sapin qui monte (0,7 s), puis essuyage radial depuis le point de clic (0,85 s).
- `src/motion/page.ts` : barres horaires qui se remplissent (stagger 60 ms), index de la carte qui suit la rubrique lue (`aria-current="location"`, défilement horizontal de la bande au téléphone).
- `src/motion/menu.ts` + Header.astro : menu plein écran sous 52 rem (`<dialog>` modal, `aria-expanded`, piège à focus, Échap, retour du focus, fermé avant la navigation). Corrige le débordement de l'en-tête à 320 px.
- Survols par rôle (3 traitements) sous `(hover: hover)`, mêmes états au focus, `:active` ; pied KYW souligné au survol ; `.split-line` pour les capitales accentuées ; reveals ajoutés (faits, mur, titres de section, rubriques de la carte, photos de la maison).
- Mesures (Playwright, `.logs/aww2-check.log`, `.logs/aww2-menu.log`) : 0 erreur console, 0 élément caché après défilement (bureau) et en mouvement réduit (5 pages), aucun débordement horizontal à 320 et 390 (5 pages), menu testé au clavier à 320 et 390, navigation par le menu et par l'en-tête OK.
- Build OK (`scripts/q.sh aww2-build pnpm build:site sites/brasserie-le-bovesse-awwwards`). DESIGN.md : checklist 19 à 47 ajoutée (phase 2).

## Reste (phase 3)
- QA navigateur complète (shoot, audit, axe, clavier) : prouver 35, 36 (`idleMotion` : la dérive est de ±4 % en x, ±3 % en y, mesurer qu'elle dépasse le seuil sans faire passer `settledMs` à null), 39, 44, 45, 47 par `report.json`.
- LCP mobile, RAPPORT.md, point 9 (détails 7 vers 8).
- Vérifier à l'œil le contraste de la légende et du texte sur les photos sous buée en cours d'essuyage.

## Décisions et pièges
- Pas de loader, pas de GL, pas de curseur suiveur (natif seul), pas d'aperçu au curseur dans l'index de la carte (la signature est la buée ; les rubriques n'ont pas toutes une photo).
- Droit à l'image : au survol, la plage essuyée est plus petite que la plage de repos (`0,85 × wr`) ; les visages restent surtout sous la buée. À regarder en revue.
- Le dialog modal de Chromium laisse sortir le focus vers le navigateur après le dernier élément : boucle explicite dans menu.ts.
- Serveur de test : `serve.mjs dist --port 4417` en `run_in_background` ; `pgrep -f` rend le PID du shell enveloppe, tuer aussi le PID `node` (ps + grep `[n]ode`).
- Pièges phase 1 toujours valables (horaires divergents, `mailto:` seulement, etc.).
