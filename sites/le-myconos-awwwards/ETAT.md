# ETAT : Le Myconos, awwwards, phase 3 (construction-3) terminée

## Fait (phase 1)
- DESIGN.md (brief, trois concepts, Concept Card, système, checklist 1 à 18), scaffold Astro 5, engine verbatim sans GL, contenu réel (carte 2026, 82 lignes, aucun placeholder), 5 pages, JSON-LD, noindex, KywFooter, OG.

## Fait (phase 2)
- Pilote `src/motion/nappe.ts` + `src/motion/idle.ts` : vent de la ruelle (horloge, pointeur, vitesse) sur les plis de serviette visibles (`--vent`) et sur la bande des plats (marquee lent, `aria-hidden`, trois copies) ; dépli des nappes `[data-nappe]` du pli vers l'angle opposé (hero en intro, sections nappe et soir, entêtes de catégories de la carte au défilement).
- Reveals déclaratifs : h1 `data-split="lines" data-intro` (5 pages), h2 split, figures de la salle en clip, menus de groupe et faits en `up`, « À table. » du pied en split.
- Survols : deux traitements (nappe tirée : CTA et lignes de plats ; trait tiré : nav, logo, téléphones, liens), sous `(hover: hover)`, mêmes états au focus, `:active` sur CTA. Lien KYW souligné au survol.
- Menu plein écran au téléphone (`Header.astro`, `src/motion/menu.ts`) ; sans JS la navigation reste en ligne.
- Finitions : `::selection` par fond, anneaux de focus par fond, `favicon-32.png` et `apple-touch-icon.png` (sharp depuis `favicon.svg`), CTA 44 px dans l'en-tête, `scroll-padding-inline` sur la barre des catégories.
- Contrôles ciblés (Playwright, 17/12) : 0 erreur console ; 0 élément caché après défilement ; 4 nappes à `clip-path: none` en fin de page ; `scrollWidth` 390 sur les 5 pages à 390 ; menu (aria-expanded, focus, piège, Échap, retour du focus) ; réduit : pas de `.motion` ni de Lenis, rien de caché ; rideau 0,7 s par sens.
- Build `scripts/q.sh build pnpm build:site sites/le-myconos-awwwards` : passe. DESIGN.md : système « Mouvement » mis à jour, checklist 19 à 47 (part code).

## Reste (phase 3)
- Shoot complet par l'agent « captures » puis lecture de `report.json` : points 35 (hover), 36 (`idleMotion`, le pli du hero est petit : si `false`, agrandir l'amplitude ou le pli), 39 (réduit), 45 (contraste), 47 (cibles).
- RAPPORT.md, jury (auto-notation `self`), checklist 42 à 63, planche de captures.
- À regarder à l'œil : le hero à 1440 × 900 ne montre que ~200 px de photo (CTA bien au-dessus de la ligne de flottaison, décision de phase 1) ; grand vide bleu au-dessus de la photo de la section « La ruelle dressée » (padding `--aere` + `align-self`).
- OG à refaire seulement si le hero change.

## Décisions
- Concept A « la nappe dressée », pas de loader, pas de GL, pas de curseur suiveur (les survols et la nappe portent le concept).
- État de repos : le pli bat au vent et la bande glisse (pas d'immobilité).
- Pas de formulaire ni de `mailto` ; réservation = `tel:`.
- Adresse 8 rue de la Halle ; horaires du site ; photos 08 et 09 écartées ; 04 et 07 non utilisées.
- Insécable avant « » » : protégé par `<span class="nw">` (SplitText coupe sinon la ligne au guillemet ; leçon proposée dans `data/usage/test-4/lecons-proposees/le-myconos.md`).

## Pièges
- `.pli::before` lit `--vent` posé en ligne par le pilote sur chaque élément visible : ne pas déplacer le pli vers un autre élément sans le classer `.pli`.
- Le dépli finit par `clip-path: none` en ligne ; un `ctx.revert()` à la navigation le nettoie.

## Phase 3 (17/12)
- Corrections : cibles < 24 px, idleMotion (pli du hero, vent), 404 vérifiée via 404.html (axe 0). Build, audit 0 FAIL, captures ciblées accueil, réservation, 404. RAPPORT.md écrit.
- Reste : deux critiques jury neufs, cocher checklist 42 à 63 dans DESIGN.md, recapturer /histoire/, accessoire à retirer.
