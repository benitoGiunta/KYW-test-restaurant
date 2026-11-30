# ETAT · coulisses-de-namur · legacy · construction-1 (2026-11-30)

## Fait
- Thème Spore (deal 1/3, draw 424bdc : Feature Stack, hero Counter, nav masthead, footer statement), tokens/base/page.css avec stamp, DESIGN.md, AUDIT.md, comp.md, entrée dans `.hallmark/log.json`.
- 7 routes + 404 : accueil, carte, boissons-vins, menus, photos, take-away-noel, contact. Build OK (`dist/coulisses-de-namur/legacy/`), noindex et KywFooter sur les 8 pages, sloplint src/styles : 0 FAIL.
- Données dans `src/data/site.ts` et `carte.json` (18 plats, prix réels).

## Reste (phases 2 et 3)
- Comps c1/c2 (`.hallmark/comps/`), sloplint `--before` et `--render`, contraste et fold mesurés, capture mobile 375.
- Nav mobile (liens en ligne qui passent à la ligne, pas de menu), jour courant dans Horaires, un reveal, états des boutons à vérifier.
- Logo calligraphique (`photos/logo5-01.png`) non utilisé : tester rouge sur fond sombre ; visuels Noël (`noel/`) non intégrés.
- Carte en Switcher non faite (Index de pills + sections empilées à la place).

## Décisions et hypothèses
- Slug « namur », restaurant à Floreffe : le site dit Floreffe (dossier.md).
- Hero Counter sans photo : les 11 photos font 226 à 760 px ; affichées à leur taille native maximale, jamais agrandies ; aucune photo libre téléchargée.
- Pop-up de déménagement transformé en bandeau sur l'accueil ; « Emile Lessire » (donnees.json).
- À vérifier avec le client : « restaurant depuis 2010 » (visuel Noël), année du menu de Noël (2025 ?), carte d'octobre 2026, photos probablement de l'ancien local.
- Slots `.fill` / placeholder : carte des boissons et vins (boissons-vins), prix des formules (menus), année Noël (take-away-noel) ; aucun avis, note ni e-mail affichés (non prouvés).
- `sites/_test-legacy/` absent : `astro.config.mjs` et `tsconfig.json` copiés de `sites/bayti-legacy/`.
