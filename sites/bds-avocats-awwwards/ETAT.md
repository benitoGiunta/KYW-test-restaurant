# ETAT (phase 2 sur 3, 24/12/2026)

## Fait
- Phase 1 : concept « La même rive », DESIGN.md, données, engine (sans GL), 7 pages, polices, logo, favicon, OG.
- Phase 2 : module pilote `src/motion/rive.ts` (matière choisie ou survolée via `data-vue`, lift « réunir » des avocats retenus, ligne d'eau, influence du pointeur, défilement de la bande au téléphone), entrée des portraits (`data-reveal="up"`, 60 ms), transition rideau d'eau, intros, menu mobile accessible, hovers et `:active`, `overflow: clip` du panorama, marge sous la bande (légendes de 3 lignes au-dessus de la ligne d'eau), légende du sélecteur espacée du titre.
- Vérification ciblée (script Playwright, serveur propre) : 1440 choix et aperçu corrects, 390 aucun débordement sur les 7 pages, menu ouvert, Échap, focus rendu ; réduit : 0 texte caché ; aucune erreur console ni requête échouée.
- Build OK : `scripts/q.sh build pnpm build:site sites/bds-avocats-awwwards`.

## Reste (phase 3)
- QA navigateur complète (agent captures), `report.json` : points 35 et 45 de DESIGN.md, `hover.noHoverChange` (les étiquettes de matière changent de bordure et de filet), contraste des légendes grisées (opacité .3 sur les portraits seulement, texte non grisé).
- Audit, jury, RAPPORT.md ; vérifier le logo du pied KYW, insécables des montants, images lazy.

## Décisions
- Repos immobile (public en situation de stress), aucune animation hors interaction ; pas de loader, pas de GL, pas de curseur suiveur.
- L'aperçu au survol n'affiche pas le message « Aucune fiche d'avocat » (lié à la seule case cochée, `role="status"`).
