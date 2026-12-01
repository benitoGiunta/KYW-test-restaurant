# ETAT · La Chine (Namur) · variante legacy · construction-1 (phase 1 sur 3)

## Fait
- Audit (`AUDIT.md`, `.hallmark/before.txt`), approche conservée, thème `brand` (couleurs et polices lues dans le CSS du client, `.hallmark/brand-spec.md`), draw a8a2ad, scaffold, stamp, entrée dans `.hallmark/log.json`.
- `DESIGN.md` (Picks, Approche, Thème, System, Tokens, Controls, Motion, Composants, cases 1 à 5 cochées), `comp.md` (c1 choisie).
- Contenu : `src/data/donnees.json` (copie) et `src/data/site.ts` (104 plats, 2 menus, horaires, liens). Rien d'inventé ; aucun placeholder, aucun slot `.fill`.
- Pages : `/` (Hero Poster, Maison, Menus, Carte index, Jardin, Horaires adresse réservation, pied mast), `/carte/` (104 plats en Rows, nav de catégories), `404`. Photos client en WebP (`public/photos/`), logo, `carte-2026.pdf` (wiring conservé).
- Build : `pnpm build:site sites/la-chine-namur-legacy` passe, `dist/la-chine-namur/legacy/` ; `pnpm index` fait. Contrôles grep : kyw-signature, noindex, « Maquette KYW » = 1 par page, aucun tiret cadratin.

## Reste (phases 2 et 3)
- Phase 2 : `sloplint --render --url` sur serveur local (lint de dist en fichiers seuls donne des faux FAIL 34 et 26a : le CSS est dans `base.css`), revue du hero, QA 375 / 1280 / 1920, nav (retrait au scroll, lien actif), jour courant dans le Schedule, un reveal au plus, barre de réservation collante mobile, état `:active` à vérifier partout.
- À vérifier au rendu : figures `data-slot` (CSS d'override pour `.fig` et `.page-head__fig`), hauteur du hero à 1280 x 800 (Floor 12), titre sticky `.cat-block h2` sous la nav collante (top 160 px à valider), contraste du texte muted sur `--color-paper-2`, nombre de mots (index ~442, plafond 450).
- Phase 3 : `RAPPORT.md`, Sweep, finish review.

## Décisions et hypothèses
- Thème : deal r0, r1, r2 refusés (aucun thème sombre brique et or) ; `scaffold --brand` depuis le CSS du client. Dit au DESIGN.md.
- Une page plus /carte/ (la carte n'existait qu'en PDF). Hypothèse : le client veut la carte lisible en HTML.
- À confirmer (auto-déclaré) : « ouvert en 2000 », « La Chine Jemappes, années 80 » (`data-verify="true"` dans `Maison.astro`).
- Nom du second menu « Menu dès deux couverts » : reformulation du libellé du PDF.
- `_test-legacy` absent : `astro.config.mjs` et `tsconfig.json` copiés de `sites/brasserie-edgard-legacy/`.
- Lecture partielle des références Hallmark par sobriété : SKILL.md en entier, brand-truth.md (début), bloom.md (début) ; layout.md, anatomy.md, gates.md, craft.md, patterns.md non relus en phase 1 (règles appliquées de mémoire de SKILL.md et du prompt) : à relire en phase 2.
