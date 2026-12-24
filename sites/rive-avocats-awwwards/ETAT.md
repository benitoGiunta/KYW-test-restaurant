# ETAT (phase 2, construction-2, avocat-v1, 24/12/2026)

## Fait (phase 1)
Concept « D'une rive à l'autre » (DESIGN.md), engine, polices, `src/data/site.ts`, 7 pages, favicon, og.jpg.

## Fait (phase 2)
- Pilote `src/motion/rive.ts` : courant (repos + vitesse de défilement + pointeur), dérive et houle des lignes d'eau sur `gsap.ticker`, pause hors écran, pont des arches scrubbé (bureau) ou arche par arche (390), rideau de transition « la rivière monte » avec vague.
- Menu mobile `src/motion/menu.ts` + `Base.astro` (sous 800 px ; la nav en ligne est masquée).
- Reveals `data-split` / `data-reveal` / `data-intro` sur toutes les pages ; trois traitements de survol (site.css, bloc « Phase 2 ») ; favicons PNG ; mouvement réduit (durées nulles, rien de caché).
- Contrôle Playwright ciblé : 0 erreur console, aucun débordement à 390 sur 7 pages, menu (Tab piégé, Échap, focus rendu), 0 texte caché en réduit. Build OK (`scripts/q.sh rive-aw2-build pnpm build:site sites/rive-avocats-awwwards`).

## Reste (phase 3)
- Shoot complet, audit, sloplint, jury, RAPPORT.md ; points 35, 36, 39, 41, 45 de DESIGN.md par `report.json`.
- Non vu à l'œil ici (pas de capture) : rendu du rideau à vague, menu ouvert, pont en cours de construction, og.jpg, mesures h1/CTA à 1280x720 et 1024x768.
- `hover.noHoverChange` possible sur la `.marque` (aucun traitement de survol décidé) : à lire en phase 3.

## Décisions et hypothèses
- Pas de loader, pas de GL, pas de suiveur de curseur, pas de parallaxe (la vue de Namur se découvre en clip).
- La transition aller + retour dure 1,6 s mesurée (0,75 s + 0,85 s, chacune ≤ 1 s).
- Premier focus du menu : bouton « Fermer ».
- Décisions de contenu de la phase 1 inchangées (voir DESIGN.md et l'historique de ce fichier).
