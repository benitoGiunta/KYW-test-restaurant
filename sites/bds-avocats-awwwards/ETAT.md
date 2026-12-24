# ETAT (phase 1 sur 3, 24/12/2026)

## Fait
- Concept « La même rive », DESIGN.md, `src/data/site.ts`, engine copié d'engine.md (sans GL), 7 pages (accueil, matières, cabinet, honoraires, rendez-vous, mentions, 404), polices, logo, favicon, OG.
- Build OK : `scripts/q.sh build pnpm build:site sites/bds-avocats-awwwards`. Pas de débordement à 1440, 1280, 1024, 390.

## Reste
- Phase 2 : `src/motion/setup.ts` (vide), transition, révélations, animation du sélecteur et de la ligne d'eau, hovers.
- Phase 3 : QA navigateur, audit, jury, RAPPORT.md ; vérifier le sélecteur au clavier, les images lazy, le logo du pied KYW, le découpage des portraits dans la bande, insécables.

## Décisions
- Voir DESIGN.md § Hypothèses. Le sélecteur fonctionne en CSS seul (`:has`).
