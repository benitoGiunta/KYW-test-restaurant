# ETAT, oh-la-vache-portfolio (phase 1 sur 3, 27/11/2026)
**Fait** : gabarit guinguette copié, contenu complet dans `src/data/site.ts` (généré depuis donnees.json : carte 22 catégories, 3 formules, horaires, photos), 6 pages statiques (accueil, carte, histoire, terrasse, reservation, 404), photos WebP, favicon, OG, DESIGN.md, build OK (`dist/oh-la-vache/portfolio/`), noindex et pied KYW présents.
**Reste (phases 2 et 3)** : QA navigateur (desktop, mobile 320/360/390, reduced motion, clavier), contraste texte sur fond noir vache, test de la table à attraper avec 12 tirages carrés, accueil : longueur du menu (4 catégories x 5 lignes), alt/captions, mesures de débordement, clics réels en-tête et capture du bas de page (leçon intégrée), RAPPORT.md, sloplint, `pnpm index`, commit de `dist/`.
**Décisions** : horaires du site (lun-jeu 11:00-22:30, ven-dim 11:00-23:45) avec note « à confirmer » ; réservation par téléphone seulement ; pas d'avis (cartes « À retenir » tirées de la carte) ; équipe, privatisation, emporter retirés ; pictos génériques conservés ; `gabarits/UTILISATION.md` non modifié (mode figé), à compléter : guinguette → oh-la-vache.
**Placeholders** : aucun `placeholder: true` ; e-mail non affiché (société, non repris).
**Pièges** : adresse 581 (le site actuel affiche 58 au hero) ; lien Facebook du site actuel erroné, on utilise celui de reseaux ; surveiller le point « salle sous tente » (déduit des photos).

---
# Phase 2 sur 3 (27/11/2026)
**Fait** : (1) signature « taches de vache » : `src/components/Taches.astro` (blobs noir vache sur les bords des heros, arrivée avec l'intro, dérive au scroll par `taches()` dans `src/motion/setup.ts`, respiration CSS `respire`, variante compacte sur les pages, 2 taches masquées sur mobile pour ne jamais passer sous un texte ou un bouton, absentes en reduced motion) ; (2) table à attraper : 12 tirages en deux rangées (y 2 % et 63 %), titre lisible à 1440, objets décalés hors bande titre ; clavier (flèches) et souris vérifiés ; (3) corrections de défauts connus du gabarit : `.table .table__rail` (rail caché au bureau), marquee en heure de Namur par `Intl` (Europe/Brussels), débordement mobile de 4 à 11 px sur carte/histoire/terrasse (`.grille-photos` padding 1.25rem + `overflow-x: clip`, `.section { overflow-x: clip }`) ; (4) mesures : 18 pages (320, 360, 390 x 6) sans débordement ni erreur console ; clics réels de l'en-tête 5/5 sur 5 pages (elementFromPoint = A) ; bas de page 1440 : bande KYW, mention « Maquette KYW… » visibles ; reduced motion : 0 texte caché, 0 opacité nulle, pas de débordement, grille droite des tirages ; build OK.
**Reste (phase 3)** : captures complètes par l'agent « captures », audit/sloplint, RAPPORT.md, `pnpm index`, mise à jour de `gabarits/UTILISATION.md` (guinguette -> oh-la-vache), commit du lot ; contraste texte sur fond noir vache à auditer par axe ; vérifier à l'oeil une page compacte desktop (taches à côté du lead, ok sur carte et terrasse) ; reporter dans `gabarits/guinguette/` les trois corrections (protégé).
**Pièges** : les taches de la page d'accueil ont un `top` négatif (coupées par le hero, voulu) ; le scratchpad est partagé avec l'agent awwwards d'oh-la-vache (mes scripts `olv-p2-*` ont été écrasés : préfixe `olvport-`) ; `dist/` ne contient pas encore `pnpm index`.

---
# Phase 3 sur 3 (27/11/2026)
**Fait** : lecture de QA-build.md et planche accueil ; correction du dock de nav mobile (5e lien coupé, 320/360/390 mesurés OK, capture 320 vérifiée) ; faux positifs 404 tranchés par mesure ; RAPPORT.md écrit ; build OK.
**Reste** : `gabarits/UTILISATION.md` et gabarit guinguette (protégés), sloplint, publication par la session de correction.

# Révision 1 (30/11/2026) : terminée, REVISION-1.md écrit, rebuild OK.

# Revue 3 (30/11/2026) : REVUE-3.md écrit, verdict PUBLIABLE (F0 0, F1 0, F2 0, F3 5). Serveur port 4851 arrêté. Reste (F3 facultatifs) : logo rogné, poids de 3 webp, guillemets avec espace simple, apostrophe droite setup.ts:55.
