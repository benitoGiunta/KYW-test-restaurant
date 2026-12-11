# ETAT.md : atelier-terroirs awwwards, phase 2 (construction-2) faite

## Fait (phase 1)
- DESIGN.md, scaffold Astro, engine verbatim sans GL, pages `/`, `/carte/`, `/a-propos/`, `/reservation/`, 404, contenu réel (voir phase 1 dans DESIGN.md).

## Fait (phase 2)
- `src/motion/moulin.ts` (pilote, repos, signature du hero), `setup.ts` (transition en cercle depuis le clic, frise, « & » du pied), `menu.ts` (dialog mobile).
- `src/components/Moulin.astro` (bol, manivelle, chute de grains) dans le hero et l'en-tête des pages intérieures ; Header avec bouton « Menu » et `<dialog id="menu-moulin">`.
- Reveals `data-split="lines"` sur les h2, `data-reveal` sur formules, lignes de carte, noms du terroir, photos (clip), mascottes.
- Hovers par rôle (3 traitements), sélection par ton, favicon PNG 32 et apple-touch 180.
- Contrôles Playwright (1440, 1280, 390, réduit) : 0 erreur console ni requête échouée, `scrollWidth` = largeur avant et après défilement, grains en mouvement sur les 4 pages, menu conforme, 0 texte caché en réduit. Build OK.
- Captures ciblées : `.shots/phase2/planche.png`, `planche2.png` (non commitées).

## Reste (phase 3)
- Shoot complet (agent captures), `report.json` : `idleMotion`, `settledMs`, `hover.noHoverChange`, contraste, clavier, réduit.
- OG composée, RAPPORT.md, checklist 42 à 63 ; vérifier 35, 36, 39, 44, 45 par `report.json`.
- À surveiller : la chute de 18 grains à 390 px paraît dense (2,6 rem) ; le survol du CTA plein croise texte et remplissage pendant ~0,3 s (voulu, à juger).

## Décisions et hypothèses
- Pas de loader, pas de GL, pas de curseur suiveur (la manivelle est l'objet du concept).
- 404 sans moulin (« Le moulin est vide. » : la mascotte suffit) ; le repos y est la graine du logo.
- Menu mobile sous 48 rem seulement ; entre 768 et 899 px la nav garde ses trois liens.

## Phase 3 (QA) faite
- QA-build.md absent : audit et 4 shoots faits ici (accueil, carte, a-propos, reservation). 0 FAIL, mesures dans RAPPORT.md.
- Correction : survol du CTA de l'en-tête sur la page courante (vérifié). Build final OK, `pnpm index` fait.
- Reste : critique jury indépendant (`/jury`), idleMotion des pages intérieures (assumé), confirmation des horaires.
