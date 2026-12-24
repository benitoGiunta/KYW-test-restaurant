# ETAT · terra-law legacy (phases 1 à 3 faites)

## Fait
- Phase 1 : audit, comps (c2), DESIGN.md, AUDIT.md, comp.md, 15 pages (404 comprise), données dans src/data, photos WebP (script `.hallmark/prepare.py`, à ne relancer que pour les photos).
- Phase 2 : menu Popover sous 60rem, un seul bouton plein, signature « galet » (image qui se pose), formulaire (validation, erreurs, mailto), ancre active, états, responsive, mouvement réduit ; virgules des listes d’avocats corrigées ; build vert, contrôle métier sans ALERTE (seule ligne § 9 : « Expertise », intitulé de situation du cabinet) ; sloplint render 9 routes 0 FAIL, 0 REFLEX, 0 WARN ; mesures 320 à 1920 sans débordement ; hero review `self`.

- Phase 3 : QA des 15 pages, corrections, og.jpg, sloplint 0 FAIL 0 REFLEX, entrée $LOG, RAPPORT.md.

## Reste
- `pnpm index` et publication (hors de cet agent).

## Pièges
- Waivers sloplint globaux en tête de page.css : ne pas les déplacer après les `@import`.
- `dist/` se sert par `serve.mjs --port 5822` pour sloplint et les mesures.

## Décisions
Hero Stage et non Poster ; thème brand, posture committed ; pas de FAQ, horaires, honoraires chiffrés ; NL = lien vers terra.law/nl ; `preflight.json` non produit.

## A vérifier (hors site)
Bloc matières de la fiche Anciaux ; BCE de L. Anciaux et des collaborateurs ; barreau « Namur-Dinant » (annuaire) contre « Namur » (fiches).
