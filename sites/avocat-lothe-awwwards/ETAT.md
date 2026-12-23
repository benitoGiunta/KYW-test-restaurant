# ETAT : avocat-lothe, variante awwwards

## Fait (phase 1, 23/12/2026)
- Concept « Le rôle », DESIGN.md, engine (sans GL ni loader), tokens, `src/data/site.ts`.
- 7 pages : accueil, matières, cabinet, honoraires (avec aide juridique), rendez-vous, mentions, 404. Favicon, og.png.

## Fait (phase 2, 23/12/2026)
- Signature : rotation des lieux dans le hero (`src/motion/role.ts`, pilote sur `gsap.ticker`), filet qui se remplit jusqu'à l'appel suivant (état de repos), ligne appelée marquée dans le registre, pause au survol du titre et hors écran.
- Transition de page « l'appel » avec le nom de la page (`src/motion/setup.ts`, `.curtain__label` dans `Base.astro`).
- Reveals `data-split="lines"` sur les h2, `data-intro` sur les h1 des pages intérieures, `data-reveal="up"` sur `.rows`, `.lieux` et les lignes du rôle.
- Hovers par rôle sous `(hover: hover)` + `:focus-visible` + `:active` (`base.css`), lien du pied KYW souligné au survol.
- Menu mobile `<dialog>` (`src/motion/menu.ts`) ; nav masquée sous 48 rem.
- `favicon-32.png`, `apple-touch-icon.png` (sharp depuis `favicon.svg`).
- Build `scripts/q.sh build2 pnpm build:site sites/avocat-lothe-awwwards` : passe. Mesures Playwright (1440, 1280, 390, 390 réduit) : 0 erreur console ni requête en échec, `scrollWidth` = largeur, rotation et article OK, menu OK (aria-expanded, focus piégé, Échap, retour du focus), transition OK.
- Grep déontologie sur `dist/` : une seule occurrence, « expertises » (activité facturable citée par le cabinet), conforme.

## Reste (phase 3)
- QA navigateur complète (agent captures), `report.json` : points 35, 36, 39, 44, 45 de DESIGN.md ; axe, jury, audit, RAPPORT.md, `pnpm index`.
- Vérifier à l'œil le hover du registre (`.is-appele` + avance) et le repos mesuré par shoot.mjs (`idleMotion`).

## Décisions et points à confirmer
- Aucun téléphone affiché : site 0472/43.63.43, BCE 0472 43 16 06. À trancher par le cabinet (CTA « Appeler » impossible d'ici là).
- Coquilles corrigées ; « 6 avocats » (cassation) et « décharge entièrement » non repris ; « obtenir réparation » reformulé ; « art. 459 » non cité.
- SAJ et SPJ développés avec leur nom officiel. Dans la rotation du hero, « devant le SAJ et SPJ » reste tel que la table `role` de site.ts (phase 1).
- Tarif de 110 € repris avec ce qu'il couvre, la convention et la TVA. Numéro de TVA non affiché ; seul le numéro BCE figure.
- Portraits en 255 px : affichés petits. Vue aérienne légendée « Namur », jamais présentée comme le cabinet.
- Phase 2 : lieu du hero à 0,74 em du titre (0,6 em sous 48 rem) pour que le plus long tienne sur une ligne au bureau et que la pile ne décale rien pendant la rotation ; h1 lu par les lecteurs d'écran via `.sr-only` (état initial), les lignes visibles sont `aria-hidden`.
- Pas de suiveur de curseur, pas de magnétisme : décision (sobriété du métier).
