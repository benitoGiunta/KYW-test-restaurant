# ETAT.md : Sushi World Namur, awwwards, phase 3 (QA) terminée

## Fait (phase 1)
- Scaffold, pages `/`, `/carte/`, `/histoire/`, `/reservation/`, 404, DESIGN.md, favicon, OG. Voir DESIGN.md.

## Fait (phase 2)
- Pilote `src/motion/huit.ts` : les huit pièces du hero (`.tranche`) jointes au premier frame, coupées à l'intro, écartées et décalées au défilement, inclinées par le pointeur, repos = le couteau repasse dans chaque coupe (0,34 % px / 1,5 s bureau, 0,65 % au téléphone). `idle.ts` (motion.md), `menu.ts` (menu plein écran du téléphone), `setup.ts` (rideau en huit tranches, pièces posées une à une `data-pieces`).
- Reveals : h1 `data-split data-intro` partout, titres h2 `data-split`, photos de la paire en `clip`, mur et menus en `up`.
- Hovers par rôle sous `(hover: hover)` + `:focus-visible` + `:active` ; lien du pied KYW souligné au survol.
- Mobile : en-tête « logo + Menu » sous 40 rem (Réserver dans le hero, le menu et le pied), débordements corrigés à 320/360/390 (`.index__nom`, `.menus__prix`, `.hors`, cercles 404).
- Build `scripts/q.sh build pnpm build:site sites/sushi-world-namur-awwwards` : passe. 0 erreur console.

## Reste (phase 3)
- Shoot complet (agent captures), `report.json` : points 35, 45 de la checklist ; jury ; RAPPORT.md.
- Vérifier `colorOnly`/`noHoverChange` sur les liens `aria-current` (la nav courante est déjà soulignée).
- `skipLinkFirst` : faux négatif connu (« Aller au contenu »).

## Décisions
- Pas de loader, pas de GL, pas de follower. Menu en `div[hidden]` (pas `<dialog>`, pour rester sous le rideau) fermé à l'entrée de transition.

## Pièges
- Repos : une respiration de toutes les coupes à la fois dépasse le seuil « settled » (0,85 % bureau, 1,71 % à 390) ; une coupe à la fois suffit.
- `.hors` en grille : `minmax(0, 1fr)` (sinon 333 px à 320).

## Phase 3
- Corrigé : contraste (jetons rose-ink/muted), LCP mobile 2024 ms (préchargement hero 760), cibles `.lien`. Build passe, audit 0 FAIL. RAPPORT.md écrit.
- Reste : critique jury non lancé, 404 et carte non re-shootées, logo mobile 176x15.
