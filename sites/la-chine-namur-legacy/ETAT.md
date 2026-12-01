# ETAT · La Chine (Namur) · variante legacy · construction-3 (phase 3 sur 3, QA faite)

## Fait (phase 2)
- Interactions : menu mobile Popover (bouton « Menu », croix, fermeture au clic sur un lien et au passage en bureau), nav avec section courante (IntersectionObserver), jour courant dans les horaires (Europe/Brussels), un reveal (script, blocs sans lien, hors reduced motion), hero qui se pose (transform), recherche de plat par nom ou numéro sur /carte/ (statut `role="status"`, état vide, bouton Effacer, Échap), rail collant des catégories avec suivi.
- Corrections de phase 1 : marge UA du `figure.hero__photo` (photo non plein cadre), h2 de l'index de la carte qui cassait la grille (lien PDF sur 4 lignes), mask du rail, adresse en `--text-lg` (ne casse plus « 165 »).
- Hover sous `(hover: hover)`, cibles 44 px sous `(pointer: coarse)`, `--nav-h` et `--catnav-h` (sticky non superposés, `scroll-padding-top` par page).
- Contrôles : `scrollWidth` = largeur à 375, 961, 1100, 1280, 1920 ; reduced motion : 0 reveal ; sans JS : rien de caché ; Tab : skip link, logo, liens, anneau 2 px.
- sloplint `--render --stage hero --url` : 0 FAIL, 3 WARN (28a x2 images sous le pli, 49 libellé nav déjà en nowrap), 1 NOTE.
- Build passe, `pnpm index` fait. DESIGN.md : cases 2, 6, 6b, 7, 17 à 72 cochées.

## Reste (phase 3 et agent captures)
- Shoot complet 375 / 1280 / 1920 par l'agent captures ; lire `QA-*.md`.
- Phase 3 : `RAPPORT.md`, Sweep, finish review. Aucun switcher de carte (la carte est une page), aucun formulaire de réservation (le `tel:` d'origine est la réservation).
- À regarder au shoot : `.cat-block h2` collant à top 145 px (desktop), rail sur la page carte à 375 (sticky à 116 px sous la nav), mention « 26.50 € » du menu (virgule en Bodoni tabulaire), 112 mots sur l'écran Maison/Menus à 1440 (NOTE 58).

## Pièges
- `scripts/q.sh` : mes scripts Playwright écrivent relativement à la racine du dépôt (`.hallmark/shots/` de la racine, déplacé).
- Hero review `self` : pas d'outil Agent.
- Le script `ui.ts` est inliné par Astro dans chaque page (`<script>` sans `src`).

## Hypothèses
- Pas de barre de réservation collante en plus : « Réserver » est déjà dans la nav collante, y compris au téléphone.
- Pas de retrait de la nav au scroll (calme, et le rail collant dépend de `--nav-h`).

## Phase 3 (QA)
- Corrigé : cibles 24 px au pointeur fin, Noto Serif SC limité à 4 caractères. Build passe, RAPPORT.md écrit.
- Reste : sloplint complet et finish review non refaits (mode test) ; polices Google non auto-hébergées.

## Revue 1 (relecteur-site, 01/12/2026)
- Fait : REVUE-1.md écrit, verdict A_CORRIGER (F0 0, F1 1, F2 5, F3 6). Serveur de revue (port 4871) arrêté.
- Reste : correction des F1/F2 listés dans REVUE-1.md ; revue 2 à lancer ensuite.
- Pièges : fonts Google non chargées dans le bac à sable (repli Times sur toutes les captures) ; recherche par numéro non vérifiée.
