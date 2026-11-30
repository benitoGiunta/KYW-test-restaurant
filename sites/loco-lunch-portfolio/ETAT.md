# ETAT : loco-lunch portfolio (phase 2 sur 3, construction-2)

## Fait (phase 1)
- Gabarit Affiche adapté, DESIGN.md, `src/data/site.ts`, 6 pages, photos WebP, favicon, OG, Plat.astro (Club en 5 couches).

## Fait (phase 2)
- Hero : le plat était hors écran (grille `.hero` / `.hero__grille` sans `minmax(0,1fr)`, h1 splitté à min-content ~9400 px) ; corrigé, hero 1440 et 375 vérifiés par capture.
- Signature « ça s'empile » : (a) driver `empile` : le ScrollTrigger visait la scène sticky (progress jamais scrubé, tout visible d'emblée) ; trigger = `.empile`, `start: 'top 56px'` ; items allumés d'après `tl.time()` (alignés sur la chute des couches) ; mesuré à 20 / 50 / 100 % : 2 / 3 / 5 items, couches 1 → 5, prix qui claque en caractères au dernier état. (b) Scène retaillée sur la hauteur de fenêtre (desktop `svh`, mobile < 768) : liste, Club et prix tiennent dans 900 et 812 px de haut (avant : prix coupé, liste sous le prix).
- Titres géants : `.display--mega` plafonné à `min(var(--t-mega), 10.4vw)` (« COMMANDER » rognait de 22 px en 1440 sans split).
- Menu mobile : page courante en encre soulignée (orange sur jaune illisible).
- États vérifiés : pastille (fermé · ouvre mardi 11h00 un lundi soir), étiquette « aujourd'hui » (lundi), menu plein écran à 375, horaires en liste à 375, bento (hover translate + ombre existants), galerie inclinée mobile (scroll-snap), reduced motion : 5 pages sans erreur console, aucun débordement (scrollWidth = clientWidth sur 5 pages x 3 modes).
- Mini-script clics réels sur l'en-tête (1440, 5 pages) et capture du bas de page : voir fin de ce fichier.

## Reste (phase 3 et captures)
- Shoot complet / audit (agent captures), sloplint, RAPPORT.md à compléter, `pnpm index`, commit de `dist/loco-lunch/` (non fait ici).
- Contraste texte ink sur orange et rose : non mesuré à l'axe (audit à lire).
- Plan SVG « Venir » schématique : lu en capture mobile, correct ; à revoir en 1440.
- Photos libres de sandwichs : toujours non ajoutées.
- `gabarits/UTILISATION.md` à mettre à jour (« affiche : makimono, loco-lunch ») ; défauts du gabarit Affiche (grille hero, trigger empile) à reporter dans `gabarits/affiche/` (mode figé : non touché).

## Pièges
- scrollWidth = clientWidth ne prouve rien avec `overflow: clip` : mesurer `getBoundingClientRect().right` des titres.
- Serveur propre sur le port 4463 (4417 pris par un autre agent), PID dans `.logs/lp2-serve.pid`.

## Clics réels et bas de page (1440)
- 5 pages x liens de l'en-tête : 0 KO (elementFromPoint = le lien, URL changée après clic).
- Bas de page : mention « Maquette KYW, certaines données sont illustratives » et logo « Réalisé par Know Your Website » visibles en fenêtre (capture lue).
- Build final passé (`scripts/q.sh lp2-build node scripts/build-site.mjs sites/loco-lunch-portfolio`, exit 0), `dist/loco-lunch/portfolio/` à jour.

## Phase 3 (QA) : terminée
- QA-build.md absent (agent captures en échec) : QA ciblée refaite, 5 pages, 0 erreur console, axe 0 sérieux après correction des contrastes orange/crème (horaires, galerie, prix formules, définition).
- RAPPORT.md réécrit pour loco-lunch. Build final passé, `dist/loco-lunch/portfolio/` à jour. Serveur 4471 arrêté.
- Reste : sloplint, `pnpm index`, publication par la session de correction.
