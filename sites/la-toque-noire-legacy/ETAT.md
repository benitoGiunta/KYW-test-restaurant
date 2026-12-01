# ETAT · la-toque-noire · variante legacy · construction-1 (phase 1 sur 3)

## Fait
- Audit (`AUDIT.md`, `.hallmark/before.txt`), approche conservée, deal 3/3 Solstice, draw 221e56, scaffold, stamp, comp (c1 choisi), `DESIGN.md` (Picks, système, composants, checklist), `comp.md`, entrée du journal `.hallmark/log.json`.
- Contenu : `src/data/site.ts`, `src/data/carte.json` (66 lignes, typographie nettoyée), photos dans `public/photos/` (2 stand-ins WebP créditées, logo du client).
- Pages statiques : `/` (hero Counter, carte en Rows, salle, vins, desserts, citation, horaires et réservation), `/avis/`, `/contact/`, `404.html`. Nav edge-aligned, pied mast, KywFooter sur les quatre pages.
- `sloplint src` : 0 FAIL, 0 Reflex, 0 WARN. Build : `scripts/q.sh build pnpm build:site sites/la-toque-noire-legacy` passe (dist/la-toque-noire/legacy/).

## Reste (phases 2 et 3)
- Phase 2 : nav mobile (liens en ligne sur deux rangs pour l’instant), huit états des contrôles, jour courant du Schedule, filtre ou tabs de la carte si utile, trois questions de reproduction du comp, `sloplint --render` et captures, `RAPPORT.md`, preflight.json.
- Phase 3 : sweep, revues, QA navigateur (375, 1440, 1920), contrastes, hero review.

## Décisions et hypothèses
- Shape Catalogue au lieu du Bento Grid tiré ; nav edge-aligned au lieu de la barre de recherche (écarts nommés dans DESIGN.md).
- Aucune photo client : deux photos de bibliothèque (bar à la bougie, carafe de vin) en `data-placeholder`, créditées dans le pied ; la bibliothèque n’a aucun plat italien.
- Horaires : annuaires (midi lun-ven et soir) ; le site Takeaway dit soir seulement : midi marqué `data-placeholder` et note visible « à confirmer ».
- Liens externes gardés : commande (site d’origine), Facebook, mentions légales, cookies, confidentialité, conditions pointent vers latoquenoireristorantenamur.be ; aucune page légale inventée. Panier, bandeau cookies et swiper Takeaway retirés (`dropped`).
- Avis : six extraits mot pour mot avec source ; notes Google (4,3, 297), Tripadvisor (4,1, 54), Takeaway (5, 54) issues de donnees.json, à vérifier. Pas d’e-mail ni de GPS (absents des sources), donc pas de carte.
- Fautes corrigées dans la carte : « Tout nos » en « Tous nos », « buratta » en « burrata », chiffres collés aux mots, apostrophes.

## Pièges
- `capture.mjs` écrase `screen-home-desktop.png` : un comp à la fois.
- Le waive 8 doit partager un mot avec la page (sinon REJECTED) et suivre le format `waive <gate> · <garde> · <raison>`.
